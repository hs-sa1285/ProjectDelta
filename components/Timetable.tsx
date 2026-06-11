"use client";

import { motion } from "framer-motion";
import { SESSIONS, WEEKS, type Session } from "@/lib/sessions";

type Props = {
  activeId: number;
  onSelect: (id: number) => void;
};

function SessionCard({
  session,
  active,
  onSelect,
}: {
  session: Session;
  active: boolean;
  onSelect: (id: number) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(session.id)}
      aria-pressed={active}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.18 }}
      className={[
        "group relative w-full overflow-hidden rounded-xl2 p-4 pl-6 text-left transition-all duration-300",
        active
          ? "glass !border-glow/30 shadow-active-card"
          : "glass hover:!border-line-strong",
      ].join(" ")}
    >
      {/* active rail: sky → indigo, like the logo mark */}
      {active && (
        <motion.span
          layoutId="active-rail"
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-glow-bright via-glow-deep to-viol-indigo"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}

      {/* hover sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-glow/[0.06] via-transparent to-viol/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <span
        className={[
          "font-mono text-[11px] tracking-[0.2em]",
          active ? "text-glow" : "text-fg-faint group-hover:text-fg-muted",
        ].join(" ")}
      >
        {session.code}
      </span>
      <p className="mt-1.5 text-[15px] font-medium leading-snug tracking-[-0.01em]">
        {session.title}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-fg-muted">
        {session.focus}
      </p>
    </motion.button>
  );
}

export default function Timetable({ activeId, onSelect }: Props) {
  return (
    <nav aria-label="Program timetable" className="space-y-10">
      {WEEKS.map((w) => {
        const weekActive = SESSIONS.some(
          (s) => s.week === w.week && s.id === activeId
        );
        return (
          <section key={w.week} aria-label={`Week ${w.week}: ${w.theme}`}>
            <div className="mb-4 flex items-center gap-4">
              <span
                className={[
                  "flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] transition-colors duration-300",
                  weekActive
                    ? "border-glow/50 text-glow"
                    : "border-line text-fg-faint",
                ].join(" ")}
              >
                {w.week}
              </span>
              <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-fg-faint">
                Week {w.week}
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <span
                className={[
                  "font-serif italic text-lg transition-colors duration-300",
                  weekActive ? "text-glow" : "text-fg-muted",
                ].join(" ")}
              >
                {w.theme}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {SESSIONS.filter((s) => s.week === w.week).map((s) => (
                <SessionCard
                  key={s.id}
                  session={s}
                  active={s.id === activeId}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </section>
        );
      })}
    </nav>
  );
}
