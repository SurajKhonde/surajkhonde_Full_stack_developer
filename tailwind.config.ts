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
        // Terminal blacks
        bg: {
          DEFAULT: "#08090a",
          raised: "#0e0f11",
          card: "#101113",
          elevated: "#15171a",
        },
        line: {
          DEFAULT: "#1d1f23",
          strong: "#2a2d33",
          accent: "#34d39940",
        },
        // Ink / text
        ink: {
          DEFAULT: "#e8ecef",
          dim: "#8a8f96",
          faint: "#50555c",
          ghost: "#2f3338",
        },
        // Accents — pulled from the ChatGPT Exporter extension
        emerald: {
          DEFAULT: "#34d399",
          deep: "#059669",
          glow: "rgba(52, 211, 153, 0.18)",
          ice: "#a7f3d0",
          mist: "#ecfdf5",
        },
        amber: "#fbbf24",
        coral: "#fb7185",
      },
      fontFamily: {
        // Display — Instrument Serif first (loaded via <link> in layout.tsx).
        // Falls back to Georgia (every OS has it) which also looks editorial in italic.
        display: [
          '"Instrument Serif"',
          '"Cormorant Garamond"',
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "ui-serif",
          "serif",
        ],
        // Mono — JetBrains Mono first, then strong system monos.
        // On macOS: SF Mono. On Windows: Cascadia/Consolas. On Linux: DejaVu/Liberation.
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          '"SF Mono"',
          '"SFMono-Regular"',
          '"Cascadia Mono"',
          '"Cascadia Code"',
          "Menlo",
          "Consolas",
          '"DejaVu Sans Mono"',
          '"Liberation Mono"',
          "monospace",
        ],
      },
      letterSpacing: {
        widest: "0.2em",
        wider: "0.14em",
      },
      maxWidth: {
        content: "72rem",
        prose: "62ch",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(52,211,153,0.55)" },
          "50%": { boxShadow: "0 0 0 6px rgba(52,211,153,0)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        cursor: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        pulse: "pulse 1.6s infinite",
        "rise-in": "riseIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fadeIn 1s ease-out both",
        cursor: "cursor 1.1s steps(1) infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
