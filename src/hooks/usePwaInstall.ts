import { useState, useEffect } from "react";

export type PwaPlatform = "android" | "ios" | "desktop";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    __deferredPwaPrompt?: BeforeInstallPromptEvent | null;
  }
}

const DISMISSED_KEY = "pwa_install_dismissed_until";
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function detectEnvironment(): {
  isStandalone: boolean;
  platformType: PwaPlatform;
  isIosNonSafari: boolean;
} {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return {
      isStandalone: true,
      platformType: "desktop",
      isIosNonSafari: false,
    };
  }

  const ua = navigator.userAgent || "";
  const nav = navigator as Navigator & { standalone?: boolean };

  const isStandalone =
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.matchMedia?.("(display-mode: fullscreen)").matches ||
    nav.standalone === true ||
    document.referrer.includes("android-app://");

  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /android/i.test(ua);
  const platformType: PwaPlatform = isIos ? "ios" : isAndroid ? "android" : "desktop";

  const isInAppBrowser = /FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|Twitter/i.test(ua);
  const isIosNonSafari = isIos && (/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) || isInAppBrowser);

  return { isStandalone, platformType, isIosNonSafari };
}

export function usePwaInstall() {
  const [env, setEnv] = useState(detectEnvironment);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const currentEnv = detectEnvironment();
    setEnv(currentEnv);

    if (window.__deferredPwaPrompt) {
      setDeferredPrompt(window.__deferredPwaPrompt);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__deferredPwaPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      window.__deferredPwaPrompt = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
      setModalOpen(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const triggerInstall = async (): Promise<"accepted" | "dismissed" | "unavailable"> => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
          window.__deferredPwaPrompt = null;
          setModalOpen(false);
          setIsInstalled(true);
          return "accepted";
        }
        return "dismissed";
      } catch (err) {
        console.error("PWA install error:", err);
      }
    }
    // Jika iOS atau desktop browser tanpa prompt event otomatis, tampilkan petunjuk modal
    setModalOpen(true);
    return "unavailable";
  };

  const dismissModal = () => {
    setModalOpen(false);
    try {
      localStorage.setItem(DISMISSED_KEY, (Date.now() + ONE_DAY_MS).toString());
    } catch {
      // Ignore
    }
  };

  return {
    isStandalone: env.isStandalone,
    platformType: env.platformType,
    isIosNonSafari: env.isIosNonSafari,
    canInstallNatively: !!deferredPrompt,
    modalOpen,
    setModalOpen,
    triggerInstall,
    dismissModal,
    isInstalled,
  };
}
