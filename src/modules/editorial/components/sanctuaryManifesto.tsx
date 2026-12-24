"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { Locale } from "@/shared/i18n/config";

interface SanctuaryManifestoProps {
  locale: Locale;
}

interface IlluminatedWordProps {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean | null;
}

function IlluminatedWord({
  word,
  accent,
  progress,
  range,
  reduced,
}: IlluminatedWordProps) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  if (reduced) {
    return (
      <span className={accent ? "italic text-gold" : ""}>{word} </span>
    );
  }

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block ${accent ? "italic text-gold" : "text-foreground"}`}
    >
      {word}
      {"\u00A0"}
    </motion.span>
  );
}

export function SanctuaryManifesto({ locale }: SanctuaryManifestoProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.42"],
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const statueY = useTransform(parallaxProgress, [0, 1], [36, -36]);
  const statueScale = useTransform(parallaxProgress, [0, 1], [1.02, 1.09]);
  const statueOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 0.94]);

  const isEs = locale === "es";

  const sentenceTokens: Array<{ word: string; accent?: boolean }> = isEs
    ? [
        { word: "En" },
        { word: "latín," },
        { word: "tenebrae", accent: true },
        { word: "nombra" },
        { word: "las" },
        { word: "sombras" },
        { word: "que" },
        { word: "descienden" },
        { word: "cuando" },
        { word: "el" },
        { word: "mundo" },
        { word: "calla:" },
        { word: "el" },
        { word: "instante" },
        { word: "en" },
        { word: "que" },
        { word: "una" },
        { word: "sola" },
        { word: "luz", accent: true },
        { word: "basta" },
        { word: "para" },
        { word: "revelar" },
        { word: "el" },
        { word: "alma" },
        { word: "de" },
        { word: "una" },
        { word: "obra." },
      ]
    : [
        { word: "In" },
        { word: "Latin," },
        { word: "tenebrae", accent: true },
        { word: "names" },
        { word: "the" },
        { word: "gathering" },
        { word: "shadows" },
        { word: "when" },
        { word: "the" },
        { word: "world" },
        { word: "falls" },
        { word: "silent—" },
        { word: "the" },
        { word: "moment" },
        { word: "a" },
        { word: "single" },
        { word: "light", accent: true },
        { word: "is" },
        { word: "enough" },
        { word: "to" },
        { word: "reveal" },
        { word: "a" },
        { word: "canvas's" },
        { word: "soul." },
      ];

  return (
    <section
      ref={sectionRef}
      id="sanctuary"
      className="relative flex min-h-[48vh] items-center overflow-hidden border-b border-border py-14 sm:min-h-[78vh] sm:py-36"
    >
      {/* Sculpture emerging progressively out of darkness on scroll */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: statueY, scale: statueScale, opacity: statueOpacity }
        }
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-60 lg:w-[66%] lg:opacity-92"
      >
        <Image
          src="/images/sculptures/statue-closeup.png"
          alt=""
          fill
          unoptimized
          sizes="66vw"
          className="statue-mask-radial object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/76 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <p className="max-w-2xl font-display text-3xl font-normal leading-[1.28] tracking-tight sm:text-4xl lg:text-[2.85rem]">
          {sentenceTokens.map((token, idx) => {
            const start = idx / sentenceTokens.length;
            const end = Math.min(1, start + 0.16);
            return (
              <IlluminatedWord
                key={`${token.word}-${idx}`}
                word={token.word}
                accent={token.accent}
                progress={scrollYProgress}
                range={[start, end]}
                reduced={prefersReducedMotion}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
