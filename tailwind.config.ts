import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F0",
        cream: "#F3EDE1",
        ink: "#111111",
        gold: {
          DEFAULT: "#B08D57",
          light: "#CDB38A",
          dark: "#8C6D3F",
        },
        stone: {
          450: "#8A847A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.25em",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 1s ease-out both",
        fadeIn: "fadeIn 1.2s ease-out both",
        slowZoom: "slowZoom 2.4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
