/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta dark "premium" — base ardosia profunda + acento ambar/dourado
        // (referencia ao mundo contabil: ouro/registro, sobriedade fiscal)
        ink: {
          950: "#0a0b0f",
          900: "#0e1016",
          850: "#13151d",
          800: "#181b24",
          700: "#232735",
          600: "#2f3445",
          500: "#3d4357",
        },
        accent: {
          DEFAULT: "#d4a64a",
          soft: "#e8c87e",
          dim: "#8a6c2e",
        },
        ok: "#34d399",
        warn: "#fbbf24",
        danger: "#f87171",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(212,166,74,0.25), 0 8px 30px -8px rgba(212,166,74,0.25)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
        "fade-up": "fade-up 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
