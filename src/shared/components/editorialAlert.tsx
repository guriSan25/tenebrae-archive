import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "@/shared/utils/cn";

type AlertVariant = "info" | "success" | "warning" | "error";

interface EditorialAlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const styles: Record<
  AlertVariant,
  { container: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    container: "border-gold/35 bg-gold-soft/45 text-foreground",
    iconColor: "text-gold",
    Icon: Info,
  },
  success: {
    container: "border-patina/45 bg-patina-soft/60 text-foreground",
    iconColor: "text-patina",
    Icon: CheckCircle2,
  },
  warning: {
    container: "border-gold/55 bg-gold-soft/75 text-foreground",
    iconColor: "text-gold",
    Icon: AlertTriangle,
  },
  error: {
    container: "border-crimson/55 bg-crimson-soft text-foreground",
    iconColor: "text-crimson",
    Icon: XCircle,
  },
};

export function EditorialAlert({
  variant = "info",
  title,
  children,
  className,
}: EditorialAlertProps) {
  const cfg = styles[variant];
  const Icon = cfg.Icon;

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed",
        cfg.container,
        className,
      )}
    >
      <Icon
        className={cn("mt-0.5 h-4 w-4 shrink-0", cfg.iconColor)}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        {title && (
          <p className="mb-0.5 font-display text-base font-bold text-foreground">
            {title}
          </p>
        )}
        <div className="text-xs leading-relaxed text-foreground/85 sm:text-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
