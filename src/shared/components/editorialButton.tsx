import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/utils/cn";

type ButtonVariant = "primary" | "gold" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantMap: Record<ButtonVariant, string> = {
  primary:
    "bg-crimson text-[#faf6ee] border border-crimson hover:bg-crimson-hover shadow-sm",
  gold: "bg-gold text-obsidian border border-gold hover:opacity-90 font-semibold shadow-sm",
  outline:
    "border border-border bg-surface text-foreground hover:border-gold hover:text-gold",
  ghost:
    "border border-transparent bg-transparent text-muted hover:bg-surface-elevated hover:text-foreground",
};

const sizeMap: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

export function EditorialButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: EditorialButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        variantMap[variant],
        sizeMap[size],
        className,
      )}
    />
  );
}
