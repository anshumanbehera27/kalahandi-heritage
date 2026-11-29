"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion";

export interface SparklesBurstProps {
  trigger: number;
  color?: string;
  particleCount?: number;
  durationMs?: number;
}

interface Particle {
  angle: number;
  distance: number;
  size: number;
  speed: number;
  twinkle: number;
}

export function SparklesBurst({
  trigger,
  color = "#d8b478",
  particleCount = 36,
  durationMs = 800,
}: SparklesBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (trigger <= 0 || reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: 40 + Math.random() * 80,
      size: 1 + Math.random() * 2,
      speed: 0.7 + Math.random() * 0.8,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let start: number | null = null;
    const loop = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(1, elapsed / durationMs);
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (const p of particles) {
        const d = p.distance * easeOut(progress) * p.speed;
        const x = cx + Math.cos(p.angle) * d;
        const y = cy + Math.sin(p.angle) * d;
        const flicker = 0.4 + 0.6 * Math.abs(Math.sin(p.twinkle + ts * 0.02));
        const alpha = (1 - progress) * flicker;
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (progress < 1) {
        raf = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [trigger, reduced, color, particleCount, durationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
