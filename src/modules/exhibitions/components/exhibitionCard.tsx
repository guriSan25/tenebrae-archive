"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import type { ExhibitionDto } from "../model/exhibitionTypes";

interface ExhibitionCardProps {
  exhibition: ExhibitionDto;
  dict: Dictionary["exhibitions"];
  index?: number;
  onReserve: (exhibition: ExhibitionDto) => void;
}

export function ExhibitionCard({
  exhibition,
  dict,
  index = 0,
  onReserve,
}: ExhibitionCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const soldOut = exhibition.availableSeats <= 0;

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 28, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.78,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex h-full flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5"
    >
      {/* Borderless Flowing Exhibition Plate */}
      <button
        type="button"
        disabled={soldOut}
        onClick={() => onReserve(exhibition)}
        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#050505] text-left disabled:cursor-default"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={exhibition.coverImagePath}
            alt={exhibition.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover grayscale-[35%] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"
        />
        <span className="absolute bottom-3 left-0 font-mono text-[10px] uppercase tracking-[0.24em] text-[#f3ede4]/85">
          {exhibition.dateRange}
        </span>
      </button>

      {/* Unboxed Fluid Typography */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold/90">
            {exhibition.galleryHall}
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal leading-snug text-foreground transition-colors duration-300 group-hover:text-gold">
            <button
              type="button"
              disabled={soldOut}
              onClick={() => onReserve(exhibition)}
              className="cursor-pointer text-left disabled:cursor-default"
            >
              {exhibition.title}
            </button>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {exhibition.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between pt-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {soldOut
              ? dict.soldOut
              : `${exhibition.availableSeats} ${dict.seatsLeft}`}
          </span>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => onReserve(exhibition)}
            className="group/btn inline-flex cursor-pointer items-center gap-1.5 border-b border-gold/55 pb-0.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>{soldOut ? dict.soldOut : dict.reservePass}</span>
            {!soldOut && (
              <ArrowUpRight
                className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
