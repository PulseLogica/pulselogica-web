import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        amber: "#FF7A00",
        midnight: "#0A0F1D",
        // brand guide restricts this to internal/dev UI — never on the public marketing site
        "tech-cyan": "#00E5FF",
        bg: "var(--bg)",
        alt: "var(--alt)",
        ink: "var(--ink)",
        sec: "var(--sec)",
        body: "var(--body)",
        line: "var(--line)",
        navbg: "var(--navbg)",
        surface: "var(--surface)",
        raised: "var(--raised)",
        field: "var(--field-bd)",
        track: "var(--track)",
        accent: "var(--accent-text)",
        edge: "var(--accent-edge)",
        tint: "var(--accent-tint)",
        onamber: "var(--color-midnight)",
        success: "var(--success)",
        "success-bg": "var(--success-bg)",
        danger: "var(--danger)",
        scrim: "var(--scrim)",
        num: "var(--num)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
