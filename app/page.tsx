"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Assessment from "@/components/Assessment";
import Timetable from "@/components/Timetable";
import SessionDetail from "@/components/SessionDetail";
import Cta from "@/components/Cta";
import { PROGRAM, SESSIONS } from "@/lib/sessions";

export default function Page() {
  const [activeId, setActiveId] = useState<number>(1);
  const active = SESSIONS.find((s) => s.id === activeId) ?? SESSIONS[0];

  const routeToSession = (id: number) => {
    setActiveId(id);
    document
      .getElementById("program")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <Hero />

      <Assessment onRoute={routeToSession} />

      <motion.section
        id="program"
        aria-label="Program structure"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.21, 0.65, 0.32, 1] }}
        className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
      >
        <div className="mb-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-glow/60" aria-hidden="true" />
            <p className="font-mono text-[11px] tracking-[0.32em] uppercase text-glow">
              The Program
            </p>
          </div>
          <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
            One month. Seven sessions.{" "}
            <span className="serif-accent text-fg-muted">One system.</span>
          </h2>
          <p className="mt-3 font-mono text-[11px] tracking-[0.25em] uppercase text-fg-faint">
            {PROGRAM.format}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Timetable activeId={activeId} onSelect={setActiveId} />
          <SessionDetail session={active} />
        </div>
      </motion.section>

      <Cta />
    </main>
  );
}
