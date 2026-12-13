"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface PaintBall {
  startX: number;
  startY: number;
  x: number;
  y: number;
  radius: number;
  color: string;
}

interface SplashDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  stretch: number;
  angle: number;
}

const BALL_COLORS = [
  "#D97706", // Amber Gold
  "#F59E0B", // Honey Ochre
  "#B85D3B", // Terracotta
  "#7D9178", // Monsoon Sage
  "#58788E", // Coastal Blue
  "#FAF5F2", // Limestone Ivory
];

export function PaintPreloader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<"playing" | "text" | "exiting" | "done">("playing");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem("amber-intro") === "seen";
    } catch {
      // Storage may be unavailable in private browsing.
    }
    if (prefersReduced || seen || !canvasRef.current?.getContext("2d")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth * window.devicePixelRatio);
    let height = (canvas.height = window.innerHeight * window.devicePixelRatio);
    const dpr = window.devicePixelRatio || 1;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
    };
    window.addEventListener("resize", handleResize);

    const cx = width / 2;
    const cy = height / 2;
    const spread = Math.min(width, height) * 0.48;

    const balls: PaintBall[] = BALL_COLORS.map((color, i) => {
      const angle = (i / BALL_COLORS.length) * Math.PI * 2 - Math.PI / 6;
      const startX = cx + Math.cos(angle) * spread;
      const startY = cy + Math.sin(angle) * spread;
      return {
        startX,
        startY,
        x: startX,
        y: startY,
        radius: (14 + (i % 2) * 5) * dpr,
        color,
      };
    });

    const drops: SplashDrop[] = [];
    let blasted = false;
    let ringRadius = 0;
    let ringAlpha = 0;
    let animId = 0;
    const startTime = performance.now();
    const CONVERGE_MS = 420;

    const spawnBlast = () => {
      blasted = true;
      ringRadius = 10 * dpr;
      ringAlpha = 0.75;

      // Primary paint splatter droplets
      for (let i = 0; i < 96; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (2.5 + Math.random() * 14) * dpr;
        const color = BALL_COLORS[i % BALL_COLORS.length];
        drops.push({
          x: cx + (Math.random() - 0.5) * 18 * dpr,
          y: cy + (Math.random() - 0.5) * 18 * dpr,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: (3 + Math.random() * 14) * dpr,
          color,
          alpha: 0.96,
          decay: 0.008 + Math.random() * 0.012,
          stretch: 1 + Math.random() * 1.6,
          angle,
        });
      }
    };

    const easeInQuart = (t: number) => t * t * t * t;

    const render = (now: number) => {
      const elapsed = now - startTime;

      ctx.clearRect(0, 0, width, height);

      if (!blasted) {
        const progress = Math.min(1, elapsed / CONVERGE_MS);
        const eased = easeInQuart(progress);

        for (const b of balls) {
          b.x = b.startX + (cx - b.startX) * eased;
          b.y = b.startY + (cy - b.startY) * eased;

          // Paint streak trail
          const trailX = b.startX + (cx - b.startX) * Math.max(0, eased - 0.16);
          const trailY = b.startY + (cy - b.startY) * Math.max(0, eased - 0.16);
          const grad = ctx.createLinearGradient(trailX, trailY, b.x, b.y);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(1, b.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = b.radius * 1.1;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(trailX, trailY);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          // Paint ball orb
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius * (1 - progress * 0.18), 0, Math.PI * 2);
          ctx.fill();
        }

        if (progress >= 1) {
          spawnBlast();
          setPhase("text");
        }
      } else {
        // Central shockwave ring
        if (ringAlpha > 0.01) {
          ringRadius += 14 * dpr;
          ringAlpha *= 0.91;
          ctx.strokeStyle = `rgba(217, 119, 6, ${ringAlpha})`;
          ctx.lineWidth = 4 * dpr;
          ctx.beginPath();
          ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Paint splash droplets
        for (const d of drops) {
          d.x += d.vx;
          d.y += d.vy;
          d.vx *= 0.93;
          d.vy *= 0.93;
          d.vy += 0.06 * dpr; // gentle gravity drift
          d.alpha = Math.max(0, d.alpha - d.decay);

          if (d.alpha <= 0.01) continue;

          ctx.save();
          ctx.globalAlpha = d.alpha;
          ctx.fillStyle = d.color;
          ctx.translate(d.x, d.y);
          ctx.rotate(d.angle);
          ctx.beginPath();
          ctx.ellipse(0, 0, d.radius * d.stretch, d.radius * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const exitTimer = setTimeout(() => setPhase("exiting"), 1050);
    const doneTimer = setTimeout(() => setPhase("done"), 1650);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      try {
        sessionStorage.setItem("amber-intro", "seen");
      } catch {
        // Viewing the site does not require storage.
      }
    }
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-label="Amber Paints intro animation"
      className={`amber-intro fixed inset-0 z-50 flex items-center justify-center bg-white transition-all duration-600 ease-out ${
        phase === "exiting" ? "pointer-events-none opacity-0 scale-[1.02]" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Center Wordmark Appearing Out of the Blast */}
      <div
        className={`relative z-10 px-6 text-center transition-all duration-500 ease-out ${
          phase === "text" || phase === "exiting"
            ? "scale-100 opacity-100"
            : "scale-75 opacity-0"
        }`}
      >
        <p className="font-mono text-[11px] font-medium tracking-[0.38em] text-accent uppercase">
          Architectural Coatings
        </p>
        <Image src="/amber-paints.svg" alt="Amber Paints" width={285} height={90} className="mx-auto mt-3 w-full max-w-[285px]" />
        <div className="mx-auto mt-4 h-0.5 w-14 bg-accent" />
      </div>

      <button
        type="button"
        onClick={() => setPhase("done")}
        className="absolute right-6 bottom-6 z-20 cursor-pointer px-3 py-1.5 font-mono text-[11px] tracking-widest text-primary uppercase transition-colors hover:text-accent"
      >
        Skip →
      </button>
    </div>
  );
}
