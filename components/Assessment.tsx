"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SESSIONS, WHATSAPP_URL } from "@/lib/sessions";

type Dim = "stage" | "sat" | "ec" | "theme" | "essay";

const QUESTIONS: { dim: Dim; idx: string; label: string; opts: { t: string; v: number }[] }[] = [
  {
    dim: "stage",
    idx: "(a)",
    label: "Where are you right now?",
    opts: [
      { t: "O Levels", v: 0 },
      { t: "AS Level", v: 1 },
      { t: "A2 / final year", v: 2 },
      { t: "Gap year", v: 3 },
    ],
  },
  {
    dim: "sat",
    idx: "(b)",
    label: "SAT status?",
    opts: [
      { t: "Not started", v: 0 },
      { t: "Studying", v: 1 },
      { t: "Scored 1400+", v: 2 },
      { t: "Scored 1500+", v: 3 },
      { t: "Scored 1550+", v: 4 },
    ],
  },
  {
    dim: "ec",
    idx: "(c)",
    label: "Your strongest extracurricular?",
    opts: [
      { t: "Nothing yet", v: 0 },
      { t: "Member of clubs", v: 1 },
      { t: "Led something", v: 2 },
      { t: "Built my own thing", v: 3 },
    ],
  },
  {
    dim: "theme",
    idx: "(d)",
    label: "Your application theme?",
    opts: [
      { t: "What’s a theme?", v: 0 },
      { t: "Vague idea", v: 1 },
      { t: "Clear theme", v: 3 },
    ],
  },
  {
    dim: "essay",
    idx: "(e)",
    label: "Essays?",
    opts: [
      { t: "Not started", v: 0 },
      { t: "Drafting", v: 1 },
      { t: "Strong drafts done", v: 3 },
    ],
  },
];

const ROUTES: Record<string, { label: string; session: number }> = {
  sat: { label: "SAT preparation", session: 4 },
  ec: { label: "extracurricular depth", session: 2 },
  theme: { label: "your application theme", session: 1 },
  essay: { label: "essays & supplements", session: 5 },
};

const BAND_LINES: Record<string, string> = {
  A: "Strong base. The gap now is precision — marks you're leaving on the table.",
  B: "Solid start. Structure will reward you more than extra effort.",
  C: "Normal for this stage — exactly when the system helps most.",
  U: "Perfect timing. You're early enough to build this properly.",
};

export default function Assessment({ onRoute }: { onRoute: (id: number) => void }) {
  const [answers, setAnswers] = useState<Partial<Record<Dim, number>>>({});

  const done = QUESTIONS.every((q) => answers[q.dim] !== undefined);
  let band = "—";
  let gapLabel = "";
  let routed = SESSIONS[0];

  if (done) {
    const dims = ["sat", "ec", "theme", "essay"] as const;
    const total = dims.reduce((t, d) => t + (answers[d] ?? 0), 0); // 0–12
    band = total >= 10 ? "A" : total >= 7 ? "B" : total >= 4 ? "C" : "U";
    let gapDim: (typeof dims)[number] = dims.reduce((a, b) =>
      (answers[a] ?? 0) <= (answers[b] ?? 0) ? a : b
    );
    if ((answers.stage ?? 0) === 0 && (answers.theme ?? 0) <= 1) gapDim = "theme";
    gapLabel = ROUTES[gapDim].label;
    routed = SESSIONS.find((s) => s.id === ROUTES[gapDim].session) ?? SESSIONS[0];
  }

  return (
    <motion.section
      id="diagnostic"
      aria-label="Predict your grade"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.65, 0.32, 1] }}
      className="mx-auto max-w-6xl px-6 pt-20 sm:pt-24"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-glow/60" aria-hidden="true" />
        <p className="font-mono text-[11px] tracking-[0.32em] uppercase text-glow">
          Diagnostic
        </p>
      </div>
      <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
        Predict your grade.{" "}
        <span className="serif-accent text-fg-muted">Then fix it.</span>
      </h2>
      <p className="mt-3 font-mono text-[11px] tracking-[0.25em] uppercase text-fg-faint">
        5 taps · 30 seconds · routes you to the right session
      </p>

      <div className="ticks mt-9 rounded-xl2 glass p-7 shadow-card">
        <span className="tick-b" aria-hidden="true" />

        {QUESTIONS.map((q) => (
          <div key={q.dim} className="mb-6 last:mb-0">
            <p className="mb-2.5 font-mono text-xs tracking-[0.14em] text-fg-muted uppercase">
              <b className="mr-2 font-medium text-glow">{q.idx}</b>
              {q.label}
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={q.label}>
              {q.opts.map((o) => {
                const selected = answers[q.dim] === o.v;
                return (
                  <button
                    key={o.t}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setAnswers((a) => ({ ...a, [q.dim]: o.v }))
                    }
                    className={[
                      "rounded-full border px-4 py-2 font-mono text-[12.5px] transition-all duration-150",
                      selected
                        ? "border-transparent bg-gradient-to-b from-glow-bright via-glow to-glow-deep font-semibold text-ink"
                        : "border-line bg-surface text-fg-muted hover:-translate-y-px hover:border-line-strong hover:text-fg",
                    ].join(" ")}
                  >
                    {o.t}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.21, 0.65, 0.32, 1] }}
              className="mt-7 border-t border-line pt-7"
              aria-live="polite"
            >
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[auto_1fr]">
                <div className="gradient-text px-3 font-serif text-8xl italic leading-[0.9]">
                  {band}
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-fg-faint">
                    Predicted band
                  </p>
                  <p className="mt-1.5 text-lg font-semibold tracking-[-0.01em]">
                    {BAND_LINES[band]}
                  </p>
                  <p className="mt-2.5 font-mono text-[13px] text-fg-muted">
                    Largest gap: <b className="font-medium text-glow">{gapLabel}</b>{" "}
                    · fixed in{" "}
                    <b className="font-medium text-glow">
                      Session {routed.id} — {routed.title}
                    </b>
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onRoute(routed.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-glow/45 bg-glow/5 px-6 py-3 text-sm font-semibold text-glow transition-all duration-150 hover:-translate-y-px hover:bg-glow/10"
                >
                  View that session’s plan <span aria-hidden="true">↓</span>
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
                >
                  Join the series <span aria-hidden="true">→</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
