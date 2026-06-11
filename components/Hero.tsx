"use client";

import { motion } from "framer-motion";
import TrajectoryField from "./TrajectoryField";
import { PROGRAM, WHATSAPP_URL } from "@/lib/sessions";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.65, 0.32, 1] as const },
  },
};

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* signature: live trajectory field */}
      <div className="absolute inset-0" aria-hidden="true">
        <TrajectoryField />
      </div>

      {/* giant Δ watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-serif italic leading-none text-[34rem] sm:text-[44rem] text-transparent opacity-[0.55]"
        style={{ WebkitTextStroke: "1px rgba(34,211,238,0.13)" }}
      >
        Δ
      </div>

      {/* top bar: logo mark + program name */}
      <div className="relative mx-auto flex max-w-6xl items-center gap-3 px-6 pt-7">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Project Delta logo" className="h-9 w-9" />
        <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-fg-muted">
          {PROGRAM.name}
        </span>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 sm:pt-24 sm:pb-32"
      >
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="h-px w-10 bg-glow/60" aria-hidden="true" />
          <p className="font-mono text-[11px] tracking-[0.32em] text-glow uppercase">
            Admissions, treated as a system
          </p>
        </motion.div>

        {/* wordmark — typed, so the trajectory field stays visible behind it */}
        <motion.h1
          variants={item}
          className="mt-9 text-6xl sm:text-8xl font-semibold tracking-[-0.03em] leading-[0.95]"
        >
          PROJECT
          <br />
          <span className="gradient-text">DELTA</span>
          <span className="serif-accent text-fg-faint text-[0.45em] align-top ml-4 hidden sm:inline">
            (n.) change in trajectory
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-10 max-w-2xl text-lg sm:text-xl leading-relaxed text-fg-muted"
        >
          Most students don&rsquo;t fail because they&rsquo;re incapable.
          <br className="hidden sm:block" />
          They fail because{" "}
          <span className="serif-accent text-fg">
            nobody tells them what actually matters.
          </span>
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {["16 A*s", "7 A Levels", "1560 SAT", "Dartmouth ’30"].map((c) => (
            <span
              key={c}
              className="glass rounded-full px-4 py-1.5 font-mono text-xs tracking-widest text-fg-muted"
            >
              {c}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center gap-6"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
          >
            Join WhatsApp Community
            <span aria-hidden="true">→</span>
          </a>
          <p className="text-sm text-fg-faint">
            Click on any session below to explore the full structure.
          </p>
        </motion.div>
      </motion.div>

      <div className="rule-faded mx-auto max-w-6xl" />
    </header>
  );
}
