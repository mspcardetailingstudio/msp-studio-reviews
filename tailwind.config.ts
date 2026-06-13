import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#07070A",
        charcoal: "#14141B",
        panel: "#1C1C24",
        steel: "#9AA0AC",
        bone: "#F4F1EA",
        gold: {
          DEFAULT: "#F2B807",
          dim: "#B8860B",
          light: "#FFD75E",
        },
        crimson: "#D6332A",
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(242,184,7,0.12) 0%, rgba(7,7,10,0) 70%)",
        "metal-line":
          "linear-gradient(90deg, transparent, rgba(244,241,234,0.6), transparent)",
        "gold-sweep":
          "linear-gradient(115deg, transparent 30%, rgba(242,184,7,0.35) 50%, transparent 70%)",
      },
      animation: {
        sweep: "sweep 2.2s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-rev": "marquee-rev 50s linear infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-120%) skewX(-12deg)" },
          "100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
