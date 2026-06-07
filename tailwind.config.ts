import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#1e1008",
        "on-background": "#faddce",
        surface: "#1e1008",
        "surface-dim": "#1e1008",
        "surface-bright": "#48352b",
        "surface-container-lowest": "#180b04",
        "surface-container-low": "#271810",
        "surface-container": "#2c1c13",
        "surface-container-high": "#37261d",
        "surface-container-highest": "#433127",
        "surface-variant": "#433127",
        "on-surface": "#faddce",
        "on-surface-variant": "#c4c7c7",
        outline: "#8e9192",
        "outline-variant": "#444748",
        primary: "#c8c6c5",
        "primary-container": "#1a1a1a",
        secondary: "#ffb4a9",
        "secondary-container": "#940f0d",
        tertiary: "#e9c349",
        "tertiary-container": "#cca730",
        abyssal: "#1a1a1a",
        basement: "#0a0a0a",
        raised: "#2a2a2a",
        ironwood: "#4e3b31",
        berserker: "#c5362b",
        aegis: "#d4af37",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-hero": ["72px", { lineHeight: "80px", letterSpacing: "0" }],
        "headline-lg": ["40px", { lineHeight: "48px", letterSpacing: "0.04em" }],
        "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "0.02em" }],
        "body-lg": ["18px", { lineHeight: "28px" }],
        "body-md": ["16px", { lineHeight: "24px" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.1em" }],
      },
      spacing: {
        unit: "8px",
        gutter: "24px",
        "margin-desktop": "64px",
        "container-max": "1440px",
      },
      maxWidth: {
        "container-max": "1440px",
      },
      borderRadius: {
        none: "0",
      },
      boxShadow: {
        ember: "inset 0 4px 12px rgba(197, 54, 43, 0.45)",
        aegis: "0 0 15px rgba(212, 175, 55, 0.55)",
        "aegis-soft": "0 0 32px rgba(212, 175, 55, 0.22)",
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(180deg, #c5362b 0%, #1a1a1a 100%)",
        "war-gradient":
          "radial-gradient(circle at 20% 15%, rgba(197, 54, 43, 0.32), transparent 32%), radial-gradient(circle at 78% 18%, rgba(212, 175, 55, 0.18), transparent 26%), linear-gradient(180deg, #1e1008 0%, #0a0a0a 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
