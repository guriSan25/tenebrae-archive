"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useToastStore, type ToastVariant } from "@/shared/store/useToastStore";

const variantStyles: Record<
  ToastVariant,
  { border: string; iconColor: string; Icon: typeof Info }
> = {
  success: {
    border: "border-patina/60",
    iconColor: "text-patina",
    Icon: CheckCircle2,
  },
  error: {
    border: "border-crimson/70",
    iconColor: "text-crimson",
    Icon: XCircle,
  },
  warning: {
    border: "border-gold/70",
    iconColor: "text-gold",
    Icon: AlertTriangle,
  },
  info: {
    border: "border-gold/50",
    iconColor: "text-gold",
    Icon: Info,
  },
};

export function ToastViewport() {
  const prefersReducedMotion = useReducedMotion();
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[80] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const cfg = variantStyles[toast.variant];
          const Icon = cfg.Icon;
          return (
            <motion.div
              key={toast.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 14, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 8, scale: 0.96 }
              }
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-start gap-3 border ${cfg.border} bg-[#0b0a09]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-xl`}
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.iconColor}`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-normal leading-snug text-foreground">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="cursor-pointer p-1 text-muted transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
