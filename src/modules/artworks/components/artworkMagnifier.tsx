"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

interface ArtworkMagnifierProps {
  src: string;
  alt: string;
  hint: string;
}

export function ArtworkMagnifier({ src, alt, hint }: ArtworkMagnifierProps) {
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
    <div>
      <div
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onMouseMove={handleMouseMove}
        className="museum-frame relative aspect-[4/5] w-full cursor-crosshair overflow-hidden rounded-2xl border border-gold/30 bg-[#0b0908]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-3"
        />

        {/* Circular Glass Curatorial Loupe */}
        {active && (
          <div
            aria-hidden="true"
            style={{
              left: `${coords.px - 84}px`,
              top: `${coords.py - 84}px`,
              backgroundImage: `url(${src})`,
              backgroundPosition: `${coords.x}% ${coords.y}%`,
              backgroundSize: "260%",
            }}
            className="pointer-events-none absolute z-20 hidden h-[168px] w-[168px] rounded-full border-2 border-gold bg-[#0b0908] bg-no-repeat shadow-[0_14px_38px_rgba(0,0,0,0.75)] ring-4 ring-obsidian/60 md:block"
          />
        )}
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[11px] text-muted">
        <ZoomIn className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span>{hint}</span>
      </p>
    </div>
  );
}
