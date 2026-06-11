"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SESSIONS, WEEKS, type Session } from "@/lib/sessions";

export default function SessionDetail({ session }: { session: Session }) {
  const theme = WEEKS.find((w) => w.week === session.week)?.theme ?? "";
  const idx = SESSIONS.findIndex((s) => s.id === session.id) + 1;

  return (
    <div className="lg:sticky lg:top-8">
      <div className="ticks rounded-xl2 glass shadow-card">
        <span className="tick-b" aria-hidden="true" />

        {/* header strip with progress */}
        <div className="border-b border-line px-6 py-4 sm:px-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.28em] uppercase text-fg-faint">
              Session Dossier
            </span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-glow">
              {session.code}
              <span className="text-fg-faint"> / {theme}</span>
            </span>
          </div>
          {/* progress meter */}
          <div className="mt-3 flex items-center gap-3">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-glow-deep via-glow to-viol"
                animate={{ width: `${(idx / SESSIONS.length) * 100}%` }}
                transition={{ duration: 0.5, ease: [0.21, 0.65, 0.32, 1] }}
              />
            </div>
            <span className="font-mono text-[11px] tabular-nums text-fg-faint">
              {String(idx).padStart(2, "0")} / {String(SESSIONS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={session.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.3, ease: [0.21, 0.65, 0.32, 1] }}
            className="p-6 sm:p-8"
          >
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              {session.title}
            </h3>
            <p className="mt-3 font-serif italic text-lg text-fg-muted">
              {session.focus}
            </p>

            <div className="mt-9">
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-fg-faint">
                What we cover
              </p>
              {(() => {
                let n = 0;
                let d = 0;
                return session.covers.map((group, gi) => (
                  <div key={gi} className={gi > 0 ? "mt-5" : "mt-4"}>
                    {group.heading && (
                      <p className="mb-2.5 font-mono text-[10.5px] tracking-[0.2em] uppercase text-viol">
                        {group.heading}
                      </p>
                    )}
                    <ul className="space-y-3.5">
                      {group.items.map((point) => {
                        n += 1;
                        d += 1;
                        return (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.08 + d * 0.05, duration: 0.35 }}
                            className="flex gap-4 text-[15px] leading-relaxed"
                          >
                            <span className="mt-[3px] font-mono text-[11px] text-glow/70">
                              {String(n).padStart(2, "0")}
                            </span>
                            <span className="text-fg/90">{point}</span>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                ));
              })()}
            </div>

            <div className="relative mt-9 overflow-hidden rounded-xl border border-glow/25 px-5 py-4">
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-glow/[0.10] to-viol/[0.06]"
              />
              <div className="relative">
                <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-glow">
                  Outcome
                </p>
                <p className="mt-2 text-[17px] font-semibold tracking-[-0.01em]">
                  {session.outcome}
                </p>
              </div>
            </div>

            <div className="mt-7 border-l border-viol/40 pl-5">
              <p className="font-serif italic text-lg leading-relaxed text-fg-muted">
                &ldquo;{session.insight}&rdquo;
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
