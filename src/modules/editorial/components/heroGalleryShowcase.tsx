"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { PenumbraCanvas } from "@/shared/components/penumbraCanvas";

interface HeroGalleryShowcaseProps {
  locale: Locale;
  dict: Dictionary["home"];
}

export function HeroGalleryShowcase({
  locale,
  dict,
}: HeroGalleryShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Liquid inertia spring so the tears glide organically with the visitor's scroll
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.0005,
  });

  // Sculpture moves intimately closer as the visitor scrolls
  const statueScale = useTransform(smoothScroll, [0, 1], [1, 1.09]);
  const statueY = useTransform(smoothScroll, [0, 1], [0, -18]);
  const titleY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.25]);
  const scrollCueOpacity = useTransform(smoothScroll, [0, 0.35], [1, 0]);

  // Scroll-driven tears (calibrated to exact eyelid & cheek pixel coordinates of 900x780 bust)
  // Right eyelid (viewer's right, her left eye): (344, 337) -> cheek curve -> (372, 545)
  const rightTearLength = useTransform(smoothScroll, [0.02, 0.78], [0, 1]);
  const rightTearOpacity = useTransform(smoothScroll, [0.0, 0.08, 0.9, 1], [0, 0.95, 0.95, 0.75]);
  const rightDropY = useTransform(smoothScroll, [0.04, 0.78], [337, 545]);
  const rightDropX = useTransform(smoothScroll, [0.04, 0.4, 0.78], [344, 358, 372]);
  const rightDropOpacity = useTransform(smoothScroll, [0.03, 0.12, 0.82, 0.98], [0, 0.95, 0.9, 0.2]);

  // Second finer tear from outer corner of right eye (emerges slightly later)
  const rightOuterLength = useTransform(smoothScroll, [0.22, 0.92], [0, 1]);
  const rightOuterOpacity = useTransform(smoothScroll, [0.18, 0.3, 0.95], [0, 0.65, 0.55]);

  // Left eyelid (viewer's left, her right eye): (268, 348) -> cheek curve -> (294, 548)
  const leftTearLength = useTransform(smoothScroll, [0.08, 0.86], [0, 1]);
  const leftTearOpacity = useTransform(smoothScroll, [0.05, 0.14, 0.92, 1], [0, 0.82, 0.82, 0.65]);
  const leftDropY = useTransform(smoothScroll, [0.1, 0.86], [348, 548]);
  const leftDropX = useTransform(smoothScroll, [0.1, 0.48, 0.86], [268, 280, 294]);
  const leftDropOpacity = useTransform(smoothScroll, [0.09, 0.18, 0.86, 1], [0, 0.85, 0.8, 0.15]);

  // Subtle moonlight tear-sheen intensifying at eyelid rim on scroll
  const lidSheenOpacity = useTransform(smoothScroll, [0, 0.2, 0.8], [0.22, 0.72, 0.85]);

  const isEs = locale === "es";

  return (
    <section
      ref={stageRef}
      className="relative h-[165vh] border-b border-border bg-background"
    >
      {/* Sticky Viewport Sanctuary Stage (Fits 100% Above the Fold Beneath Header) */}
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden">
        {/* Live 60fps Cathedral Mist, Moonlight Shafts & Floating Ash Motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <PenumbraCanvas intensity="hero" />
          <div className="animate-mist absolute -bottom-24 left-1/2 h-[260px] w-[1080px] -translate-x-1/2 rounded-full bg-gradient-to-t from-foreground/[0.08] via-foreground/[0.025] to-transparent blur-3xl dark:from-white/[0.07]" />
        </div>

        {/* Ultra-Subtle Top Coordinates (Almost Translucent) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
          className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-5 font-mono text-[9.5px] uppercase tracking-[0.34em] text-foreground/28 sm:px-10 lg:px-12"
        >
          <span>{dict.heroEdition}</span>
          <span className="hidden sm:inline">
            {isEs ? "SALAS I — XXVI" : "GALLERIES I — XXVI"}
          </span>
        </motion.div>

        {/* CENTER STAGE: Monumental Carved TENEBRAE + Commanding Weeping Veiled Virgin */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4">
          {/* Ghostly Carved Wordmark Behind the Sculpture */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { y: titleY, opacity: titleOpacity }
            }
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center"
          >
            <span className="font-gothic text-[clamp(3.6rem,14.5vw,13.5rem)] font-bold leading-none tracking-[0.12em] text-foreground/[0.095] dark:text-[#f3ede4]/[0.105]">
              TENEBRAE
            </span>
          </motion.div>

          {/* Commanding Close-Up Veiled Virgin + Pixel-Locked SVG Scroll Tears */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24, scale: 0.96, filter: "blur(5px)" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { scale: statueScale, y: statueY }
            }
            className="relative z-10 aspect-[900/780] h-[60vh] max-h-[660px] min-h-[340px] max-w-[90vw]"
          >
            <Image
              src="/images/sculptures/weeping-virgin-hero.png"
              alt={
                isEs
                  ? "TENEBRAE — Escultura de la Virgen velada en mármol oscuro"
                  : "TENEBRAE — Dark marble veiled weeping Virgin sculpture"
              }
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 92vw, 760px"
              className="object-fill drop-shadow-[0_32px_70px_rgba(0,0,0,0.92)]"
            />

            {/* Anatomically Calibrated Scroll-Driven Tears Overlay (900x780 Exact Ratio) */}
            {!prefersReducedMotion && (
              <svg
                viewBox="0 0 900 780"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  {/* Realistic wet dark-silver liquid gradient with faint obsidian-crimson depth */}
                  <linearGradient
                    id="tearLiquidRight"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#c8d0d8" stopOpacity="0.18" />
                    <stop offset="35%" stopColor="#e8edf2" stopOpacity="0.58" />
                    <stop offset="78%" stopColor="#9aa5b0" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#f3ede4" stopOpacity="0.92" />
                  </linearGradient>

                  <linearGradient
                    id="tearShadowTrack"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#050505" stopOpacity="0.05" />
                    <stop offset="50%" stopColor="#140809" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#260c0e" stopOpacity="0.35" />
                  </linearGradient>

                  <radialGradient id="tearDropPearl" cx="38%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#cdd5dc" stopOpacity="0.78" />
                    <stop offset="85%" stopColor="#3c2a2c" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                  </radialGradient>

                  <filter id="wetGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle wet moisture shimmer along both closed lower eyelids */}
                <motion.ellipse
                  cx="346"
                  cy="337"
                  rx="13"
                  ry="2.2"
                  fill="#e4eaf0"
                  filter="url(#wetGlow)"
                  style={{ opacity: lidSheenOpacity }}
                />
                <motion.ellipse
                  cx="270"
                  cy="348"
                  rx="10"
                  ry="1.8"
                  fill="#d5dce3"
                  filter="url(#wetGlow)"
                  style={{ opacity: lidSheenOpacity }}
                />

                {/* === VIEWER'S RIGHT EYE (Her Left Eye) — Primary Tear === */}
                {/* Soft dark wet groove on marble beneath the highlight */}
                <motion.path
                  d="M 344 337 C 347 372, 356 410, 362 452 C 367 485, 370 516, 372 545"
                  fill="none"
                  stroke="url(#tearShadowTrack)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  style={{
                    pathLength: rightTearLength,
                    opacity: rightTearOpacity,
                  }}
                />
                {/* Luminous silver-liquid highlight stream */}
                <motion.path
                  d="M 344 337 C 347 372, 356 410, 362 452 C 367 485, 370 516, 372 545"
                  fill="none"
                  stroke="url(#tearLiquidRight)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  filter="url(#wetGlow)"
                  style={{
                    pathLength: rightTearLength,
                    opacity: rightTearOpacity,
                  }}
                />
                {/* Descending glistening teardrop bead */}
                <motion.g
                  style={{
                    x: rightDropX,
                    y: rightDropY,
                    opacity: rightDropOpacity,
                  }}
                >
                  <path
                    d="M 0 -7 C 3.4 -1, 4.4 2.8, 0 6.5 C -4.4 2.8, -3.4 -1, 0 -7 Z"
                    fill="url(#tearDropPearl)"
                    filter="url(#wetGlow)"
                  />
                  <circle cx="-1" cy="0.5" r="1.2" fill="#ffffff" opacity="0.9" />
                </motion.g>

                {/* Secondary delicate tear trace from outer corner */}
                <motion.path
                  d="M 360 335 C 365 366, 373 402, 381 446"
                  fill="none"
                  stroke="url(#tearLiquidRight)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{
                    pathLength: rightOuterLength,
                    opacity: rightOuterOpacity,
                  }}
                />

                {/* === VIEWER'S LEFT EYE (Her Right Eye) — Shadowed Cheek Tear === */}
                <motion.path
                  d="M 268 348 C 271 384, 278 424, 285 466 C 289 495, 292 522, 294 548"
                  fill="none"
                  stroke="url(#tearShadowTrack)"
                  strokeWidth="4.8"
                  strokeLinecap="round"
                  style={{
                    pathLength: leftTearLength,
                    opacity: leftTearOpacity,
                  }}
                />
                <motion.path
                  d="M 268 348 C 271 384, 278 424, 285 466 C 289 495, 292 522, 294 548"
                  fill="none"
                  stroke="url(#tearLiquidRight)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  filter="url(#wetGlow)"
                  style={{
                    pathLength: leftTearLength,
                    opacity: leftTearOpacity,
                  }}
                />
                <motion.g
                  style={{
                    x: leftDropX,
                    y: leftDropY,
                    opacity: leftDropOpacity,
                  }}
                >
                  <path
                    d="M 0 -6.2 C 3 -0.8, 3.8 2.4, 0 5.8 C -3.8 2.4, -3 -0.8, 0 -6.2 Z"
                    fill="url(#tearDropPearl)"
                    filter="url(#wetGlow)"
                  />
                  <circle cx="-0.8" cy="0.4" r="1" fill="#ffffff" opacity="0.85" />
                </motion.g>
              </svg>
            )}
          </motion.div>
        </div>

        {/* BOTTOM WHISPER-QUIET TRANSLUCENT EDITORIAL BAR (Never Steals Spotlight) */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 pb-10 sm:flex-row sm:items-end sm:px-10 lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md"
          >
            <h1 className="font-display text-2xl font-normal leading-[1.15] tracking-tight text-foreground/58 sm:text-3xl">
              {dict.heroTitleLine1}{" "}
              <span className="italic text-foreground/38">
                {dict.heroTitleLine2}
              </span>
            </h1>

            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-foreground/42 sm:text-[13px]">
              {isEs
                ? "Un archivo vivo de pintura gótica, claroscuro y surrealismo oscuro. Cinco siglos de belleza melancólica para contemplar sin prisa."
                : "A living archive of gothic painting, chiaroscuro, and dark surrealism—five centuries of melancholic beauty for unhurried contemplation."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-7">
              <Link
                href={`/${locale}/archive`}
                className="group inline-flex items-center gap-2 border-b border-foreground/20 pb-1 font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/55 transition-colors duration-300 hover:border-foreground/55 hover:text-foreground/90"
              >
                <span>{dict.exploreArchive}</span>
                <ArrowUpRight
                  className="h-3 w-3 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/${locale}/masters`}
                className="group inline-flex items-center gap-2 border-b border-transparent pb-1 font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/38 transition-colors duration-300 hover:border-foreground/35 hover:text-foreground/80"
              >
                <span>
                  {isEs ? "Linaje de Maestros" : "Lineage of Masters"}
                </span>
                <ArrowUpRight
                  className="h-3 w-3 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          <motion.a
            href="#sanctuary"
            style={prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }}
            className="group hidden flex-col items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.34em] text-foreground/35 transition-colors hover:text-foreground/70 sm:inline-flex"
          >
            <span>{isEs ? "Descender" : "Descend"}</span>
            <span className="flex flex-col items-center">
              <span className="h-9 w-[1px] bg-gradient-to-b from-foreground/35 to-transparent transition-all duration-500 group-hover:h-11" />
              <ArrowDown
                className="-mt-1 h-3 w-3 opacity-65 transition-transform duration-300 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
