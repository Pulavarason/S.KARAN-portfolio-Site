import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#211B35",
          soft: "#211B35",
          line: "#3B3157",
        },
        bone: {
          DEFAULT: "#F3F0FF",
          soft: "#EBE6FB",
          muted: "#C4B5FD",
        },
        ivory: {
          DEFAULT: "#F3F0FF",
          soft: "#EBE6FB",
          line: "#D9D1EF",
        },
        charcoal: {
          DEFAULT: "#211B35",
          muted: "#6F6788",
        },
        accent: {
          DEFAULT: "var(--accent)",
          secondary: "var(--accent-secondary)",
          hover: "var(--accent-hover)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
