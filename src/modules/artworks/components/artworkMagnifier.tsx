"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

interface ArtworkMagnifierProps {
  src: string;
  alt: string;
  hint: string;
  accentHex?: string;
}

export function ArtworkMagnifier({
  src,
  alt,
  hint,
  accentHex = "#c9a55c",
}: ArtworkMagnifierProps) {
  const [active, setActive] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50, px: 0, py: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const x = Math.max(0, Math.min(100, (px / rect.width) * 100));
    const y = Math.max(0, Math.min(100, (py / rect.height) * 100));
    setCoords({ x, y, px, py });
  };

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={handleMouseMove}
      className="relative h-[54dvh] min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#050505] sm:h-[66dvh] lg:h-[calc(100dvh-4rem)]"
    >
      {/* Subtle atmospheric color echo behind the canvas */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(ellipse 68% 68% at 50% 50%, ${accentHex}24, transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Full-bleed natural canvas presentation — zero frame, zero border */}
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-contain object-center transition-transform duration-700"
      />

      {/* Soft right-edge atmospheric blend into the reading room on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-background via-background/45 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/85 via-background/25 to-transparent lg:from-[#050505]/70"
      />

      {/* Circular Glass Curatorial Loupe */}
      {active && (
        <div
          aria-hidden="true"
          style={{
            left: `${coords.px - 90}px`,
            top: `${coords.py - 90}px`,
            backgroundImage: `url(${src})`,
            backgroundPosition: `${coords.x}% ${coords.y}%`,
            backgroundSize: "260%",
          }}
          className="pointer-events-none absolute z-20 hidden h-[180px] w-[180px] rounded-full border border-gold/75 bg-[#050505] bg-no-repeat shadow-[0_20px_50px_rgba(0,0,0,0.85)] ring-4 ring-black/60 md:block"
        />
      )}

      {/* Whisper-quiet hover hint (desktop pointer only; hidden on touch mobile) */}
      <p
        className={`pointer-events-none absolute bottom-5 left-6 z-10 hidden items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#f3ede4]/55 transition-opacity duration-300 md:flex ${
          active ? "opacity-0" : "opacity-100"
        }`}
      >
        <ZoomIn className="h-3.5 w-3.5 text-gold/80" aria-hidden="true" />
        <span>{hint}</span>
      </p>
    </div>
  );
}
