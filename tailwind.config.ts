import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf6e3",
          100: "#f5e8c8",
          200: "#e8d4a0",
          300: "#d4b870",
          400: "#c96a7a",
          500: "#b85060",
          600: "#a03a4a",
          700: "#852d3a",
          800: "#6b2430",
          900: "#541d26",
        },
        surface: {
          DEFAULT: "#1a0d12",
          card: "#231118",
          border: "#4a1d2a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
