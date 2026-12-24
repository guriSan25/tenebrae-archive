"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface EditorialSelectOption {
  value: string;
  label: string;
}

interface EditorialSelectProps {
  value: string;
  onChange: (nextValue: string) => void;
  options: EditorialSelectOption[];
  ariaLabel: string;
  align?: "left" | "right";
}

export function EditorialSelect({
  value,
  onChange,
  options,
  ariaLabel,
  align = "left",
}: EditorialSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 bg-transparent px-2.5 text-left font-mono text-[10.5px] uppercase tracking-[0.16em] text-foreground/90 transition-colors hover:text-gold focus:outline-none"
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 ${
            open ? "rotate-180 text-gold" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${
              align === "right" ? "right-0" : "left-0"
            } top-[calc(100%+8px)] z-50 max-h-[380px] min-w-full w-max max-w-[calc(100vw-3rem)] sm:max-w-[320px] overflow-y-auto border border-border/80 bg-[#0b0a09]/98 py-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.92)] backdrop-blur-xl`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 whitespace-nowrap px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      isSelected
                        ? "bg-surface-elevated text-gold"
                        : "text-muted hover:bg-surface-elevated/60 hover:text-foreground"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <Check
                        className="h-3 w-3 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
