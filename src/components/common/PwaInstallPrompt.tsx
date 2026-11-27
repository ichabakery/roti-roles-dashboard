import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Share, Smartphone, Monitor } from "lucide-react";
import { usePwaInstall } from "@/hooks/usePwaInstall";

export const PwaInstallPrompt: React.FC = () => {
  const {
    isStandalone,
    platformType,
    canInstallNatively,
    modalOpen,
    setModalOpen,
    triggerInstall,
    dismissModal,
  } = usePwaInstall();

  // Jika sudah terpasang sebagai standalone app, tidak perlu tampilkan tombol/modal
  if (isStandalone) {
    return null;
  }

  return (
    <>
      {/* Floating Install Button di pojok kanan atas */}
      {canInstallNatively && (
        <div className="fixed top-3 right-4 sm:top-4 sm:right-6 z-50 animate-in fade-in slide-in-from-top-3 duration-300">
          <Button
            onClick={() => triggerInstall()}
            size="sm"
            className="shadow-md bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install Aplikasi</span>
          </Button>
        </div>
      )}

      {/* Petunjuk Panduan Install (Desktop, Android, iOS) */}
      <Dialog open={modalOpen} onOpenChange={(open) => !open && dismissModal()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2">
              {platformType === "desktop" ? (
                <Monitor className="w-6 h-6" />
              ) : (
                <Smartphone className="w-6 h-6" />
              )}
            </div>
            <DialogTitle className="text-center text-lg font-bold">
              Pasang Aplikasi Icha Bakery
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-muted-foreground">
              Akses cepat tanpa address bar, performa lebih stabil, dan siap digunakan seperti aplikasi asli.
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 text-sm text-foreground space-y-3">
            {platformType === "ios" && (
              <div className="bg-muted/50 rounded-lg p-3 space-y-2 border border-border">
                <p className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Cara pasang di iPhone / iPad (Safari):
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-muted-foreground">
                  <li>
                    Tekan tombol <span className="font-semibold text-foreground">Bagikan / Share</span>{" "}
                    <Share className="inline w-3.5 h-3.5 mx-1" /> di browser Safari.
                  </li>
                  <li>
                    Gulir ke bawah dan pilih{" "}
                    <span className="font-semibold text-foreground">Tambah ke Layar Utama (Add to Home Screen)</span>.
                  </li>
                  <li>
                    Tekan <span className="font-semibold text-foreground">Tambah</span> di pojok kanan atas.
                  </li>
                </ol>
              </div>
            )}

            {platformType === "android" && (
              <div className="bg-muted/50 rounded-lg p-3 space-y-2 border border-border">
                <p className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Cara pasang di Android (Chrome / Edge):
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-muted-foreground">
                  <li>
                    Tekan tombol menu titik tiga (⋮) di pojok kanan atas browser.
                  </li>
                  <li>
                    Pilih <span className="font-semibold text-foreground">Tambahkan ke Layar Utama</span> atau{" "}
                    <span className="font-semibold text-foreground">Install Aplikasi</span>.
                  </li>
                  <li>Konfirmasi pemasangan.</li>
                </ol>
              </div>
            )}

            {platformType === "desktop" && (
              <div className="bg-muted/50 rounded-lg p-3 space-y-2 border border-border">
                <p className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Cara pasang di Komputer / Laptop:
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-muted-foreground">
                  <li>
                    Klik ikon <span className="font-semibold text-foreground">Install App</span> di sisi kanan address bar browser (Chrome / Edge).
                  </li>
                  <li>
                    Atau buka menu titik tiga (⋮) → <span className="font-semibold text-foreground">Pasang Icha Bakery</span>.
                  </li>
                </ol>
              </div>
            )}
          </div>

          <DialogFooter className="sm:justify-between flex gap-2">
            <Button variant="ghost" size="sm" onClick={dismissModal}>
              Nanti Saja
            </Button>
            {canInstallNatively && (
              <Button size="sm" onClick={() => triggerInstall()}>
                Install Sekarang
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
