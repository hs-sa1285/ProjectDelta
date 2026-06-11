import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05080F", // page background — near-black navy
        "ink-2": "#080D1A",
        surface: "rgba(13, 19, 36, 0.55)", // glass cards
        "surface-solid": "#0C1222",
        line: "rgba(146, 162, 200, 0.10)",
        "line-strong": "rgba(146, 162, 200, 0.22)",
        // logo palette
        glow: {
          DEFAULT: "#22D3EE", // cyan-400
          bright: "#A5F3FC", // cyan-200
          deep: "#0EA5E9", // sky-500
          dim: "rgba(34, 211, 238, 0.10)",
        },
        viol: {
          DEFAULT: "#8B5CF6", // violet-500
          indigo: "#6366F1", // indigo-500
          dim: "rgba(139, 92, 246, 0.10)",
        },
        fg: {
          DEFAULT: "#EDEFF6",
          muted: "#97A0B8",
          faint: "#5C6580",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 40px rgba(0,0,0,0.45)",
        "cyan-glow":
          "0 0 0 1px rgba(34,211,238,0.35), 0 4px 24px rgba(34,211,238,0.18), 0 12px 60px rgba(34,211,238,0.10)",
        "active-card":
          "0 1px 0 rgba(255,255,255,0.05) inset, 0 0 0 1px rgba(34,211,238,0.20), 0 16px 50px rgba(0,0,0,0.5)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
