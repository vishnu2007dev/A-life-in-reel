import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        gold: {
          DEFAULT: "#C9A96E",
          dim: "#8B7044",
          bright: "#E8C98A",
        },
        paper: "#F5F1E8",
        cinema: {
          gray: "#A0A0A0",
          black: "#050505",
          dark: "#0D0D0D",
          mid: "#1A1A1A",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter:    ["var(--font-inter)", "system-ui", "sans-serif"],
        script:   ["var(--font-script)", "cursive"],
        sans:     ["var(--font-inter)", "system-ui", "sans-serif"],
        serif:    ["var(--font-playfair)", "Georgia", "serif"],
        mono:     ["'Courier New'", "Courier", "monospace"],
      },
      screens: {
        xs: "475px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      animation: {
        grain: "grain 0.4s steps(1) infinite",
        projector: "projector 3s ease-in-out infinite",
        flicker: "flicker 0.15s infinite",
        scanline: "scanline 8s linear infinite",
        "shimmer-sweep": "shimmer-sweep 2.5s linear infinite",
        "reel-spin": "reel-spin 2s linear infinite",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -10%)" },
          "20%": { transform: "translate(-15%, 5%)" },
          "30%": { transform: "translate(7%, -25%)" },
          "40%": { transform: "translate(-5%, 25%)" },
          "50%": { transform: "translate(-15%, 10%)" },
          "60%": { transform: "translate(15%, 0%)" },
          "70%": { transform: "translate(0%, 15%)" },
          "80%": { transform: "translate(3%, 35%)" },
          "90%": { transform: "translate(-10%, 10%)" },
        },
        projector: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.65" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "48%": { opacity: "1" },
          "49%": { opacity: "0.92" },
          "50%": { opacity: "1" },
          "98%": { opacity: "1" },
          "99%": { opacity: "0.88" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "shimmer-sweep": {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "reel-spin": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
