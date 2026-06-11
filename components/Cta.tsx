"use client";

import { motion } from "framer-motion";
import { PROGRAM, WHATSAPP_URL } from "@/lib/sessions";

export default function Cta() {
  return (
    <footer className="relative mt-10 overflow-hidden">
      <div className="rule-faded mx-auto max-w-6xl" />

      {/* cyan halo behind the closing block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[420px] w-[820px] max-w-[95vw] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(34,211,238,0.10), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.21, 0.65, 0.32, 1] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            className="mx-auto h-16 w-16 select-none"
            draggable={false}
          />

          <h2 className="mt-7 text-4xl sm:text-5xl font-semibold tracking-[-0.025em]">
            PROJECT <span className="gradient-text">DELTA</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
            A structured system for ambitious students preparing for{" "}
            <span className="serif-accent text-fg">top universities.</span>
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.25em] uppercase text-fg-faint">
            {PROGRAM.duration} · {PROGRAM.format}
          </p>

          <div className="mt-12 flex flex-col items-center gap-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex items-center gap-2 rounded-full px-9 py-4 text-sm font-semibold"
            >
              Join WhatsApp Community
              <span aria-hidden="true">→</span>
            </a>

            {/* QR code → WhatsApp community */}
            <div className="flex flex-col items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ticks relative block rounded-xl glass p-2"
                aria-label="Scan or tap to join the WhatsApp community"
              >
                <span className="tick-b" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/qr.png"
                  alt="QR code for the WhatsApp community"
                  className="h-32 w-32 rounded-lg"
                />
              </a>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-fg-faint">
                Scan to join
              </p>
            </div>
          </div>

          <p className="mt-20 font-mono text-[11px] tracking-[0.25em] text-fg-faint">
            16 A*s • 7 A Levels • 1560 SAT • Dartmouth &rsquo;30
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
