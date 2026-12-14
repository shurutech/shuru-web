import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./views/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        "brand-yellow": "#FFC94D",
        "brand-yellow-hover": "#E8B23A",
        "brand-navy": "#0B1A3F",
        "border-grey": "#D9DCE3",
        navy: "#0B1A3F",
        slate: "#5B6478",
        muted: "#8A92A3",
        teal: "#1A9AAE",
        "teal-light": "#4FC3D6",
        yellow: "#FFC94D",
        footer: "#C5CAD6",
        "footer-bg": "#070B1F",
        "cta-bg": "#0B1B3F",
        "shimmer-teal": "#2EC4C6",
        "shimmer-yellow": "#FFC845",
        "shimmer-blue": "#8FD3F4",
        "shimmer-gold": "#C9A24A",
        "footer-muted": "#9AA3B8",
        "footer-copy": "#FFFFFF8C",
        "header-border": "#E5E7EB",
        "menu-border": "#EEEBF3",
        "icon-tile": "#EAF5FB",
        "insights-navy": "#0F1E3D",
        "insights-teal": "#1A9BB0",
        "insights-muted": "#5B6577",
        "insights-thumb": "#EAF3FA",
        "insights-focus": "#F2F8FB",
      },
      fontFamily: {
        sans: [
          "var(--font-body)",
          "IBM Plex Sans",
          "ui-sans-serif",
          "sans-serif",
        ],
        heading: [
          "var(--font-heading)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "sans-serif",
        ],
        body: [
          "var(--font-body)",
          "IBM Plex Sans",
          "ui-sans-serif",
          "sans-serif",
        ],
      },
      fontSize: {
        display: [
          "clamp(2.5rem, 0.42rem + 5.21vw, 3.75rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
        h1: [
          "clamp(2.125rem, 0.67rem + 3.65vw, 3rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em" },
        ],
        h2: [
          "clamp(1.75rem, 0.92rem + 2.08vw, 2.25rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em" },
        ],
        h3: [
          "clamp(1.375rem, 0.75rem + 1.56vw, 1.75rem)",
          { lineHeight: "1.2", letterSpacing: "-0.015em" },
        ],
        h4: [
          "clamp(1.25rem, 0.83rem + 1.04vw, 1.5rem)",
          { lineHeight: "1.25", letterSpacing: "-0.01em" },
        ],
        h5: [
          "clamp(1.125rem, 0.92rem + 0.52vw, 1.25rem)",
          { lineHeight: "1.3", letterSpacing: "-0.01em" },
        ],
        stat: [
          "clamp(2.25rem, 1.42rem + 2.08vw, 2.75rem)",
          { lineHeight: "1", letterSpacing: "-0.02em" },
        ],
        subtitle: [
          "clamp(1.125rem, 0.71rem + 1.04vw, 1.375rem)",
          { lineHeight: "1.3", letterSpacing: "-0.01em" },
        ],
        lead: [
          "clamp(1.0625rem, 0.95rem + 0.3vw, 1.125rem)",
          { lineHeight: "1.6", letterSpacing: "0" },
        ],
        quote: [
          "clamp(1.125rem, 0.92rem + 0.52vw, 1.25rem)",
          { lineHeight: "1.5", letterSpacing: "0" },
        ],
        body: [
          "clamp(0.9375rem, 0.85rem + 0.25vw, 1rem)",
          { lineHeight: "1.6", letterSpacing: "0" },
        ],
        "body-sm": [
          "clamp(0.875rem, 0.8rem + 0.16vw, 0.9375rem)",
          { lineHeight: "1.5", letterSpacing: "0" },
        ],
        caption: [
          "clamp(0.75rem, 0.65rem + 0.26vw, 0.8125rem)",
          { lineHeight: "1.4", letterSpacing: "0" },
        ],
        eyebrow: [
          "clamp(0.6875rem, 0.48rem + 0.52vw, 0.8125rem)",
          { lineHeight: "1.3", letterSpacing: "0.14em" },
        ],
        index: [
          "clamp(0.75rem, 0.65rem + 0.26vw, 0.8125rem)",
          { lineHeight: "1", letterSpacing: "0.04em" },
        ],
      },
      borderRadius: {
        none: "0px",
      },
      boxShadow: {
        card: "0 18px 40px -24px rgb(11 26 63 / 0.35)",
        header: "0 1px 8px rgb(11 26 63 / 0.08)",
        menu: "0px 24px 48px -24px #0B1B3F47",
      },
      keyframes: {
        "dropdown-in": {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "menu-in": {
          from: { opacity: "0", transform: "translateX(12px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "cta-glow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(28px, -16px, 0)" },
        },
        "cta-copied-in": {
          from: { opacity: "0", color: "#FFE7A8" },
          to: { opacity: "1", color: "#FFC94D" },
        },
        "letter-settle": {
          from: { color: "var(--letter-accent)", opacity: "1" },
          to: { color: "#ffffff", opacity: "1" },
        },
        "letter-line-in": {
          from: { color: "#ffffff" },
          to: { color: "var(--letter-accent)" },
        },
        "letter-shimmer": {
          "0%": { color: "#ffffff" },
          "15%": { color: "var(--letter-accent)" },
          "100%": { color: "#ffffff" },
        },
      },
      animation: {
        "dropdown-in": "dropdown-in 160ms ease-out",
        "menu-in": "menu-in 200ms ease-out",
        "cta-glow": "cta-glow 16s ease-in-out infinite",
        "cta-copied-in": "cta-copied-in 300ms ease-out forwards",
        "letter-settle": "letter-settle 220ms ease-out forwards",
        "letter-line-in": "letter-line-in 220ms ease-out forwards",
        "letter-shimmer": "letter-shimmer 500ms ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
