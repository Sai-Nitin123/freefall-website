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
          50: "#e6fff9",
          100: "#ccfff2",
          200: "#99ffe5",
          300: "#66ffd8",
          400: "#00d4aa",
          500: "#00aa88",
          600: "#00886a",
          700: "#00664d",
          800: "#004433",
          900: "#00221a",
          950: "#00110d",
        },
        surface: {
          DEFAULT: "var(--bg-surface)",
          card: "var(--bg-muted)",
          border: "var(--border-color)",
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
