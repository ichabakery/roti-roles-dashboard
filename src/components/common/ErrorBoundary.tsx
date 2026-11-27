import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an error:", error, errorInfo);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[100dvh] flex items-center justify-center bg-background px-4">
          <div className="max-w-md w-full text-center space-y-4 p-6 bg-card border border-border rounded-xl shadow-sm">
            <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto text-xl font-bold">
              !
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              Terjadi Kendala pada Aplikasi
            </h2>
            <p className="text-sm text-muted-foreground">
              Sistem mendeteksi kendala tak terduga. Silakan muat ulang halaman atau kembali ke beranda.
            </p>
            <div className="flex gap-3 justify-center pt-2">
              <Button variant="outline" size="sm" onClick={this.handleGoHome}>
                Beranda
              </Button>
              <Button size="sm" onClick={this.handleReload}>
                Muat Ulang
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
