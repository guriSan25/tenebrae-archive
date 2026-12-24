"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  prevLabel: string;
  nextLabel: string;
  pageOfLabel: string;
}

export function PaginationControls({
  page,
  totalPages,
  onPageChange,
  prevLabel,
  nextLabel,
  pageOfLabel,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Archive pagination"
      className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row"
    >
      <p className="font-mono text-xs text-muted">
        {pageOfLabel}{" "}
        <span className="font-bold text-foreground">
          {String(page).padStart(2, "0")}
        </span>{" "}
        / {String(totalPages).padStart(2, "0")}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="inline-flex h-9 items-center gap-1 border border-border bg-transparent px-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{prevLabel}</span>
        </button>

        {pages.map((num) => {
          const active = num === page;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex h-9 w-9 items-center justify-center font-mono text-xs transition-all ${
                active
                  ? "border border-crimson bg-crimson text-[#faf6ee]"
                  : "border border-border bg-transparent text-muted hover:border-gold hover:text-foreground"
              }`}
            >
              {String(num).padStart(2, "0")}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="inline-flex h-9 items-center gap-1 border border-border bg-transparent px-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>{nextLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
