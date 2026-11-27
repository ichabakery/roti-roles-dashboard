import React from 'react';
import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceSuspendedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceSuspendedModal: React.FC<ServiceSuspendedModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="suspension-title"
      aria-describedby="suspension-desc"
    >
      <div className="bg-card border border-destructive/40 shadow-2xl rounded-2xl max-w-md w-full overflow-hidden p-6 sm:p-7 text-center relative animate-in zoom-in-95 duration-200">
        {/* Warning Icon Badge */}
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive">
          <ShieldAlert className="w-9 h-9" />
        </div>

        {/* Title */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/10 text-destructive mb-3">
          <AlertTriangle className="w-3.5 h-3.5" />
          SYSTEM LOCK STATUS
        </div>

        <h3 id="suspension-title" className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Service Temporarily Suspended
        </h3>

        {/* Description */}
        <p id="suspension-desc" className="text-sm text-muted-foreground mt-3 leading-relaxed">
          Database access and cloud operations have been locked due to pending service renewal and maintenance inactivity. Please contact your system administrator or billing support to restore full service access.
        </p>

        {/* Error Code & Status info */}
        <div className="mt-5 p-3 rounded-lg bg-muted/60 border border-border text-xs text-muted-foreground flex flex-col gap-1 text-left font-mono">
          <div className="flex justify-between">
            <span className="text-muted-foreground/80">Instance:</span>
            <span className="font-semibold text-foreground">ichabakery-db-primary</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground/80">Status:</span>
            <span className="text-destructive font-semibold">DATABASE_READ_ONLY_LOCKED</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground/80">Ref Code:</span>
            <span className="text-foreground">ERR_SUB_EXPIRED_04</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 rounded-xl shadow-md"
            onClick={onClose}
          >
            OK
          </Button>
        </div>
      </div>
    </div>
  );
};
