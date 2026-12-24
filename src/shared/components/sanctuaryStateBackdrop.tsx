"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, RotateCcw } from "lucide-react";
import { PenumbraCanvas } from "./penumbraCanvas";

interface SanctuaryStateBackdropProps {
  code: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  primaryHref?: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function SanctuaryStateBackdrop({
  code,
  title,
  subtitle,
  backgroundImage,
  primaryHref = "/es",
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  onRetry,
  retryLabel,
}: SanctuaryStateBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-20 text-center">
      {/* Breathing Full-Bleed Gothic Artwork Backdrop */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.42 }
            : {
                opacity: 0.44,
                scale: [1.04, 1.11, 1.04],
              }
        }
        transition={{
          opacity: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
          scale: { duration: 22, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover object-center grayscale-[28%] contrast-110"
        />
      </motion.div>

      {/* Deep Obsidian Radial Vignette + Live Mist & Floating Ash Motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.42)_0%,rgba(5,5,5,0.86)_65%,#050505_100%)]"
      />
      <PenumbraCanvas intensity="subtle" />

      {/* Ghostly Carved Code Watermark Behind Title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
      >
        <span className="font-gothic text-[clamp(8rem,26vw,22rem)] font-bold leading-none tracking-[0.12em] text-[#f3ede4]/[0.055]">
          {code}
        </span>
      </div>

      {/* Centered Poetic Message & Sober Architectural Actions */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 22, filter: "blur(4px)" }
        }
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-xl"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-gold/85">
          TENEBRAE · {code}
        </p>

        <h1 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-6xl">
          {title}
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-7">
          {onRetry && retryLabel && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex cursor-pointer items-center gap-2 border border-gold/60 bg-gold/10 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-all hover:border-gold hover:bg-gold hover:text-obsidian"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>
          )}

          <Link
            href={primaryHref}
            className="group inline-flex items-center gap-2.5 border border-gold/55 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>{primaryLabel}</span>
          </Link>

          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="group inline-flex items-center gap-2 border-b border-border/80 pb-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted transition-colors hover:border-gold hover:text-foreground"
            >
              <span>{secondaryLabel}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}
