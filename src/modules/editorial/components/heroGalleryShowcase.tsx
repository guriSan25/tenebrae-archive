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

  // Smooth liquid inertia so tears glide organically with the visitor's scroll
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.0005,
  });

  // Painting breathes subtly closer as the visitor scrolls
  const canvasScale = useTransform(smoothScroll, [0, 1], [1, 1.08]);
  const canvasY = useTransform(smoothScroll, [0, 1], [0, -14]);
  const titleY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.22]);
  const scrollCueOpacity = useTransform(smoothScroll, [0, 0.35], [1, 0]);

  // Calibrated to exact painted eye & cheek coordinates of mater-dolorosa-hero.png (1040x1320)
  // Viewer's Left Eye (her lit right eye): (499, 478) -> cheek curve -> (453, 760)
  const leftTearLength = useTransform(smoothScroll, [0.03, 0.78], [0, 1]);
  const leftTearOpacity = useTransform(
    smoothScroll,
    [0.0, 0.08, 0.9, 1],
    [0, 0.92, 0.92, 0.72],
  );
  const leftDropX = useTransform(
    smoothScroll,
    [0.04, 0.42, 0.78],
    [499, 476, 453],
  );
  const leftDropY = useTransform(smoothScroll, [0.04, 0.78], [478, 760]);
  const leftDropOpacity = useTransform(
    smoothScroll,
    [0.03, 0.12, 0.82, 0.98],
    [0, 0.95, 0.88, 0.18],
  );

  // Viewer's Right Eye (her shadowed left eye): (688, 544) -> shadowed cheek -> (616, 782)
  const rightTearLength = useTransform(smoothScroll, [0.1, 0.86], [0, 1]);
  const rightTearOpacity = useTransform(
    smoothScroll,
    [0.06, 0.16, 0.92, 1],
    [0, 0.72, 0.72, 0.55],
  );
  const rightDropX = useTransform(
    smoothScroll,
    [0.11, 0.48, 0.86],
    [688, 654, 616],
  );
  const rightDropY = useTransform(smoothScroll, [0.11, 0.86], [544, 782]);
  const rightDropOpacity = useTransform(
    smoothScroll,
    [0.1, 0.2, 0.86, 1],
    [0, 0.78, 0.72, 0.14],
  );

  // Subtle moist waterline sheen intensifying gently on scroll
  const waterlineOpacity = useTransform(
    smoothScroll,
    [0, 0.18, 0.8],
    [0.24, 0.72, 0.86],
  );

  const isEs = locale === "es";

  return (
    <section
      ref={stageRef}
      className="relative h-[165vh] border-b border-border bg-background"
    >
      {/* Sticky Viewport Sanctuary Stage (Fits 100% Above the Fold Beneath Header) */}
      <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden">
        {/* Live 60fps Soft Nocturnal Halo, Drifting Mist & Floating Ash Motes */}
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

        {/* CENTER STAGE: Carved TENEBRAE + Authentic 17th-Century Chiaroscuro Mater Dolorosa */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4">
          {/* Ghostly Carved Wordmark Behind the Masterwork */}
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
            <span className="font-gothic text-[clamp(3.6rem,14.5vw,13.5rem)] font-bold leading-none tracking-[0.12em] text-foreground/[0.11] dark:text-[#f3ede4]/[0.12]">
              TENEBRAE
            </span>
          </motion.div>

          {/* High-Res Public Domain Mater Dolorosa + Pixel-Locked Scroll-Driven Tears */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 20, scale: 0.97, filter: "blur(5px)" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { scale: canvasScale, y: canvasY }
            }
            className="relative z-10 aspect-[1040/1320] h-[66vh] max-h-[710px] min-h-[360px] max-w-[88vw]"
          >
            <Image
              src="/images/sculptures/mater-dolorosa-hero.png"
              alt={
                isEs
                  ? "Mater Dolorosa — Según Sassoferrato (siglo XVII, Dominio Público)"
                  : "Mater Dolorosa — After Sassoferrato (17th century, Public Domain)"
              }
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 88vw, 620px"
              className="object-fill"
            />

            {/* Anatomically Calibrated Scroll-Driven Tears Overlay (1040x1320 Exact Space) */}
            {!prefersReducedMotion && (
              <svg
                viewBox="0 0 1040 1320"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <defs>
                  {/* Warm-silver liquid glaze matching Baroque oil candlelight */}
                  <linearGradient
                    id="baroqueTearLit"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#f4e6cf" stopOpacity="0.14" />
                    <stop offset="40%" stopColor="#f8efe2" stopOpacity="0.52" />
                    <stop offset="82%" stopColor="#e5c89e" stopOpacity="0.68" />
                    <stop offset="100%" stopColor="#fffaf2" stopOpacity="0.92" />
                  </linearGradient>

                  <linearGradient
                    id="baroqueTearShadow"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#1b0e08" stopOpacity="0.06" />
                    <stop offset="55%" stopColor="#1c0d07" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#26100a" stopOpacity="0.28" />
                  </linearGradient>

                  <radialGradient id="baroqueDropBead" cx="38%" cy="32%" r="66%">
                    <stop offset="0%" stopColor="#fffdf8" stopOpacity="0.96" />
                    <stop offset="48%" stopColor="#e9d8be" stopOpacity="0.72" />
                    <stop offset="86%" stopColor="#462b1c" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                  </radialGradient>

                  <filter
                    id="baroqueWetGlow"
                    x="-40%"
                    y="-40%"
                    width="180%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="1.6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Moist lower-eyelid waterline glints */}
                <motion.ellipse
                  cx="494"
                  cy="476"
                  rx="18"
                  ry="2.6"
                  transform="rotate(9 494 476)"
                  fill="#f7ecdc"
                  filter="url(#baroqueWetGlow)"
                  style={{ opacity: waterlineOpacity }}
                />
                <motion.ellipse
                  cx="684"
                  cy="542"
                  rx="15"
                  ry="2.2"
                  transform="rotate(10 684 542)"
                  fill="#dfcfb7"
                  filter="url(#baroqueWetGlow)"
                  style={{ opacity: waterlineOpacity }}
                />

                {/* === VIEWER'S LEFT EYE (Her Lit Right Eye) === */}
                <motion.path
                  d="M 499 478 C 492 528, 480 584, 468 646 C 461 686, 456 724, 453 760"
                  fill="none"
                  stroke="url(#baroqueTearShadow)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  style={{
                    pathLength: leftTearLength,
                    opacity: leftTearOpacity,
                  }}
                />
                <motion.path
                  d="M 499 478 C 492 528, 480 584, 468 646 C 461 686, 456 724, 453 760"
                  fill="none"
                  stroke="url(#baroqueTearLit)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  filter="url(#baroqueWetGlow)"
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
                    d="M 0 -8.5 C 4.2 -1.2, 5.4 3.4, 0 8 C -5.4 3.4, -4.2 -1.2, 0 -8.5 Z"
                    fill="url(#baroqueDropBead)"
                    filter="url(#baroqueWetGlow)"
                  />
                  <circle cx="-1.3" cy="0.6" r="1.5" fill="#fffdf8" opacity="0.92" />
                </motion.g>

                {/* === VIEWER'S RIGHT EYE (Her Shadowed Left Eye) === */}
                <motion.path
                  d="M 688 544 C 678 594, 663 644, 646 694 C 636 724, 626 752, 616 782"
                  fill="none"
                  stroke="url(#baroqueTearShadow)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  style={{
                    pathLength: rightTearLength,
                    opacity: rightTearOpacity,
                  }}
                />
                <motion.path
                  d="M 688 544 C 678 594, 663 644, 646 694 C 636 724, 626 752, 616 782"
                  fill="none"
                  stroke="url(#baroqueTearLit)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  filter="url(#baroqueWetGlow)"
                  style={{
                    pathLength: rightTearLength,
                    opacity: rightTearOpacity,
                  }}
                />
                <motion.g
                  style={{
                    x: rightDropX,
                    y: rightDropY,
                    opacity: rightDropOpacity,
                  }}
                >
                  <path
                    d="M 0 -7.2 C 3.5 -1, 4.5 2.8, 0 6.8 C -4.5 2.8, -3.5 -1, 0 -7.2 Z"
                    fill="url(#baroqueDropBead)"
                    filter="url(#baroqueWetGlow)"
                  />
                  <circle cx="-1" cy="0.5" r="1.2" fill="#fffdf8" opacity="0.82" />
                </motion.g>
              </svg>
            )}
          </motion.div>
        </div>

        {/* BOTTOM WHISPER-QUIET TRANSLUCENT EDITORIAL BAR */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 pb-9 sm:flex-row sm:items-end sm:px-10 lg:px-12">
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

          <div className="hidden flex-col items-end gap-4 sm:flex">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.26em] text-foreground/28">
              {isEs
                ? "Mater Dolorosa · Según Sassoferrato (s. XVII)"
                : "Mater Dolorosa · After Sassoferrato (17th c.)"}
            </p>
            <motion.a
              href="#sanctuary"
              style={
                prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }
              }
              className="group inline-flex flex-col items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.34em] text-foreground/35 transition-colors hover:text-foreground/70"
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
      </div>
    </section>
  );
}
