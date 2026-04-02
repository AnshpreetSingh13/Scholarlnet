import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D7377",
          light: "#10918A",
          dark: "#0A5C5F",
          50: "#E6F5F5",
          100: "#B3E2E3",
          200: "#80CFD1",
          300: "#4DBBBD",
          400: "#26A0A2",
          500: "#0D7377",
          600: "#0B6163",
          700: "#094E4F",
          800: "#073B3C",
          900: "#052828",
        },
        accent: {
          DEFAULT: "#3730A3",
          light: "#4F46E5",
          dark: "#2E2889",
          50: "#EEEDFA",
          100: "#D4D1F3",
          200: "#B9B5EB",
          500: "#3730A3",
        },
        coral: {
          DEFAULT: "#F38181",
          light: "#F7ACAC",
          dark: "#EF5656",
          50: "#FEF0F0",
          500: "#F38181",
        },
        beige: "#FDF6EC",
        "dark-slate": "#1A1D29",
        "dark-surface": "#242838",
        "dark-border": "#374151",
        success: "#059669",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(13, 115, 119, 0.4)" },
          "50%": { boxShadow: "0 0 20px 5px rgba(13, 115, 119, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
