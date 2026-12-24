"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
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

interface Pillar {
  key: string;
  roman: string;
  titleEs: string;
  titleEn: string;
  textEs: string;
  textEn: string;
}

const pillars: Pillar[] = [
  {
    key: "penumbra",
    roman: "I",
    titleEs: "Penumbra",
    titleEn: "Penumbra",
    textEs:
      "En el claroscuro, la sombra nunca es vacío: es el abrazo silencioso que vuelve inolvidable un solo destello de luz sobre la piel o el mármol.",
    textEn:
      "In chiaroscuro, shadow is never emptiness—it is the quiet embrace that makes a single sliver of light on skin or marble unforgettable.",
  },
  {
    key: "silencio",
    roman: "II",
    titleEs: "Silencio",
    titleEn: "Stillness",
    textEs:
      "Frente al ruido fugaz de lo cotidiano, el arte gótico nos invita a detener el pulso, contemplar el detalle y escuchar lo que permanece oculto.",
    textEn:
      "Against the fleeting noise of everyday life, gothic art invites us to slow our pulse, linger on brushwork, and listen to what remains unspoken.",
  },
  {
    key: "memoria",
    roman: "III",
    titleEs: "Memoria",
    titleEn: "Memory",
    textEs:
      "Cinco siglos de pintura, grabado y surrealismo oscuro dialogando en un mismo lugar: de los tenebristas barrocos a las visiones contemporáneas.",
    textEn:
      "Five centuries of painting, etching, and dark surrealism conversing in one sanctuary—from baroque tenebrists to contemporary dreamscapes.",
  },
];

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
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (reduced) {
    return (
      <span className={accent ? "italic text-gold" : ""}>{word} </span>
    );
  }

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block transition-colors ${
        accent ? "italic text-gold" : "text-foreground"
      }`}
    >
      {word}
      {"\u00A0"}
    </motion.span>
  );
}

export function SanctuaryManifesto({ locale }: SanctuaryManifestoProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.42"],
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const statueY = useTransform(parallaxProgress, [0, 1], [36, -36]);
  const statueScale = useTransform(parallaxProgress, [0, 1], [1.02, 1.1]);
  const statueOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0.42, 0.92],
  );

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

  const currentPillar = pillars[activePillar];

  return (
    <section
      ref={sectionRef}
      id="sanctuary"
      className="relative overflow-hidden border-b border-border py-28 sm:py-36 lg:py-44"
    >
      {/* Sculpture emerging progressively out of darkness on scroll */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: statueY, scale: statueScale, opacity: statueOpacity }
        }
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-60 lg:w-[64%] lg:opacity-90"
      >
        <Image
          src="/images/sculptures/statue-closeup.png"
          alt=""
          fill
          unoptimized
          sizes="66vw"
          className="statue-mask-radial object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/78 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-2xl">
          {/* Subtle Latin Etymology Whisper */}
          <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.34em] text-gold/85">
            <span className="h-[1px] w-7 bg-gold/60" />
            <span>
              {isEs
                ? "Tenebrae · /ˈtɛ.nɛ.brae̯/ · Del latín, penumbra"
                : "Tenebrae · /ˈtɛn.ə.briː/ · Latin, the gathering dark"}
            </span>
          </p>

          {/* Scroll-Illuminated Poetic Manifesto */}
          <p className="mt-7 font-display text-3xl font-normal leading-[1.28] tracking-tight sm:text-4xl lg:text-[2.6rem]">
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

          {/* Interactive Three Pillars of TENEBRAE */}
          <div className="mt-12 max-w-xl">
            <div
              role="tablist"
              aria-label={isEs ? "Esencia de Tenebrae" : "Essence of Tenebrae"}
              className="flex flex-wrap items-center gap-7 border-b border-border/70 pb-3.5"
            >
              {pillars.map((pillar, idx) => {
                const active = idx === activePillar;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    className={`relative flex cursor-pointer items-baseline gap-2 pb-1 font-mono text-[10.5px] uppercase tracking-[0.26em] transition-colors duration-300 ${
                      active
                        ? "text-foreground"
                        : "text-muted/75 hover:text-foreground"
                    }`}
                  >
                    <span className="text-[9px] text-gold">{pillar.roman}</span>
                    <span>{isEs ? pillar.titleEs : pillar.titleEn}</span>
                    {active && (
                      <motion.span
                        layoutId="sanctuary-pillar-line"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                        }}
                        className="absolute inset-x-0 -bottom-[15px] h-[1.5px] bg-gold"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[84px] pt-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentPillar.key}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 10, filter: "blur(3px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(3px)" }
                  }
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm leading-relaxed text-muted sm:text-[15px]"
                >
                  {isEs ? currentPillar.textEs : currentPillar.textEn}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Quiet Archival Coordinates */}
          <div className="mt-6 flex flex-wrap items-center gap-6 font-mono text-[9.5px] uppercase tracking-[0.26em] text-muted/75">
            <span>XXVI {isEs ? "Obras" : "Works"}</span>
            <span className="h-2.5 w-[1px] bg-border" />
            <span>{isEs ? "Cinco Siglos" : "Five Centuries"}</span>
            <span className="h-2.5 w-[1px] bg-border" />
            <span>1577 — 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
