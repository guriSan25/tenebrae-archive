import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

type BadgeVariant = "default" | "crimson" | "gold" | "patina" | "outline";

interface EditorialBadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-border bg-surface-elevated text-foreground",
  crimson: "border-crimson/45 bg-crimson-soft text-crimson",
  gold: "border-gold/45 bg-gold-soft text-gold",
  patina: "border-patina/45 bg-patina-soft text-patina",
  outline: "border-border bg-transparent text-muted",
};

export function EditorialBadge({
  variant = "default",
  children,
  className,
}: EditorialBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
