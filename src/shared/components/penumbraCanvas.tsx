"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PenumbraCanvasProps {
  /** Intensity preset: 'hero' for full dramatic cathedral mist & embers, 'subtle' for section headers */
  intensity?: "hero" | "subtle";
  className?: string;
}

interface EmberMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
  warm: boolean;
}

interface MistVeil {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speedX: number;
  speedY: number;
  phase: number;
  opacity: number;
  tint: "silver" | "gold" | "crimson";
}

export function PenumbraCanvas({
  intensity = "hero",
  className = "",
}: PenumbraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };

    const moteCount = intensity === "hero" ? 56 : 28;
    const veilCount = intensity === "hero" ? 6 : 4;

    const motes: EmberMote[] = [];
    const veils: MistVeil[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      motes.length = 0;
      for (let i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.9,
          vy: -(0.12 + Math.random() * 0.34),
          vx: (Math.random() - 0.5) * 0.16,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.12 + Math.random() * 0.45,
          warm: Math.random() > 0.35,
        });
      }

      veils.length = 0;
      const tints: Array<MistVeil["tint"]> = ["silver", "gold", "crimson"];
      for (let i = 0; i < veilCount; i++) {
        veils.push({
          x: Math.random() * width,
          y: height * (0.2 + Math.random() * 0.72),
          rx: width * (0.26 + Math.random() * 0.28),
          ry: height * (0.18 + Math.random() * 0.24),
          speedX: (i % 2 === 0 ? 1 : -1) * (0.06 + Math.random() * 0.08),
          speedY: (Math.random() - 0.5) * 0.03,
          phase: Math.random() * Math.PI * 2,
          opacity:
            intensity === "hero"
              ? 0.055 + Math.random() * 0.055
              : 0.04 + Math.random() * 0.04,
          tint: tints[i % tints.length],
        });
      }
    };

    resize();
    initParticles();

    const onResize = () => {
      resize();
      initParticles();
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.0065;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      ctx.clearRect(0, 0, width, height);

      // 1. Diagonal cathedral moonlight shafts breathing slowly from above
      if (intensity === "hero") {
        ctx.save();
        for (let r = 0; r < 3; r++) {
          const sway = Math.sin(time * 0.6 + r * 1.9) * width * 0.045;
          const beamX = width * (0.32 + r * 0.18) + sway + (pointer.x - 0.5) * 28;
          const beamWidth = width * (0.12 + r * 0.03);
          const grad = ctx.createLinearGradient(beamX, 0, beamX + width * 0.08, height * 0.92);
          grad.addColorStop(0, "rgba(243, 237, 228, 0.055)");
          grad.addColorStop(0.45, "rgba(210, 176, 104, 0.028)");
          grad.addColorStop(1, "rgba(5, 5, 5, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(beamX - beamWidth * 0.35, 0);
          ctx.lineTo(beamX + beamWidth * 0.35, 0);
          ctx.lineTo(beamX + beamWidth * 1.15, height);
          ctx.lineTo(beamX - beamWidth * 0.65, height);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Drifting volumetric gothic smoke veils
      for (const v of veils) {
        v.x += v.speedX;
        v.y += Math.sin(time + v.phase) * 0.12 + v.speedY;

        if (v.x - v.rx > width + 80) v.x = -v.rx;
        if (v.x + v.rx < -80) v.x = width + v.rx;

        const breathingAlpha =
          v.opacity * (0.78 + 0.22 * Math.sin(time * 0.8 + v.phase));
        const rgb =
          v.tint === "gold"
            ? "210, 176, 104"
            : v.tint === "crimson"
              ? "158, 36, 40"
              : "218, 212, 204";

        const g = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, v.rx);
        g.addColorStop(0, `rgba(${rgb}, ${breathingAlpha.toFixed(4)})`);
        g.addColorStop(0.55, `rgba(${rgb}, ${(breathingAlpha * 0.32).toFixed(4)})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.save();
        ctx.translate(v.x, v.y);
        ctx.scale(1, v.ry / Math.max(1, v.rx));
        ctx.translate(-v.x, -v.y);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Soft chiaroscuro cursor halo (candlelight reflection in darkness)
      const spotX = pointer.x * width;
      const spotY = pointer.y * height;
      const spotRadius = Math.max(width, height) * (intensity === "hero" ? 0.34 : 0.26);
      const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, spotRadius);
      spotGrad.addColorStop(
        0,
        intensity === "hero"
          ? "rgba(210, 176, 104, 0.075)"
          : "rgba(210, 176, 104, 0.055)",
      );
      spotGrad.addColorStop(0.55, "rgba(158, 36, 40, 0.022)");
      spotGrad.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // 4. Floating ash embers & golden dust motes rising quietly
      for (const m of motes) {
        m.y += m.vy;
        m.x += m.vx + Math.sin(time * 1.4 + m.phase) * 0.16;

        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.45 + 0.55 * Math.sin(time * 2.1 + m.phase);
        const a = m.alpha * twinkle;
        ctx.fillStyle = m.warm
          ? `rgba(210, 176, 104, ${a.toFixed(3)})`
          : `rgba(243, 237, 228, ${(a * 0.78).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [intensity, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
