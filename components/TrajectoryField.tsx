"use client";

import { useEffect, useRef } from "react";

/**
 * TrajectoryField — the signature visual.
 * Faint streaks of light rise and bend upward across the hero:
 * trajectories changing. Delta, drawn live.
 */
export default function TrajectoryField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      max: number;
      cyan: boolean;
      trail: { x: number; y: number }[];
    };

    let particles: P[] = [];

    const spawn = (): P => ({
      x: Math.random() * w * 0.9,
      y: h * (0.55 + Math.random() * 0.55),
      vx: 0.35 + Math.random() * 0.5,
      vy: -(0.08 + Math.random() * 0.18),
      life: 0,
      max: 240 + Math.random() * 260,
      cyan: Math.random() < 0.62,
      trail: [],
    });

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(46, Math.floor(w / 30));
      particles = Array.from({ length: count }, spawn);
      particles.forEach((p) => (p.life = Math.random() * p.max));
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        p.life += 1;
        p.vy -= 0.0035; // the trajectory bends upward
        p.x += p.vx;
        p.y += p.vy;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 34) p.trail.shift();

        const fade =
          Math.min(p.life / 60, 1) * Math.min((p.max - p.life) / 60, 1);
        if (p.life > p.max || p.x > w + 40 || p.y < -40) {
          Object.assign(p, spawn(), { x: -20 + Math.random() * w * 0.3 });
          p.trail = [];
          continue;
        }
        if (p.trail.length < 2 || fade <= 0) continue;

        const a = Math.max(0, fade) * (p.cyan ? 0.22 : 0.16);
        const grad = ctx.createLinearGradient(
          p.trail[0].x,
          p.trail[0].y,
          p.x,
          p.y
        );
        const c = p.cyan ? "34, 211, 238" : "139, 92, 246";
        grad.addColorStop(0, `rgba(${c}, 0)`);
        grad.addColorStop(1, `rgba(${c}, ${a})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.cyan ? 1.4 : 1.1;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let i = 1; i < p.trail.length; i++) {
          ctx.lineTo(p.trail[i].x, p.trail[i].y);
        }
        ctx.stroke();

        ctx.fillStyle = `rgba(${c}, ${a * 1.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(step);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduce) {
      for (let i = 0; i < 120; i++) {
        for (const p of particles) {
          p.vy -= 0.0035;
          p.x += p.vx;
          p.y += p.vy;
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 34) p.trail.shift();
        }
      }
      step();
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
