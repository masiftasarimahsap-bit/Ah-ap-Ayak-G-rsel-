import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          50:  "#FAF6EE",
          100: "#F2E8D4",
          200: "#E2C998",
          300: "#D4A855",
          400: "#C88D2A",
          500: "#B87520",
          600: "#9A5F18",
          700: "#7A4A12",
          800: "#5C360C",
          900: "#3D2308",
        },
        ink: {
          50:  "#F5F0E8",
          100: "#EAE0CC",
          200: "#C8B88A",
          300: "#A0865A",
          400: "#6B5A3E",
          500: "#3D2E1A",
          600: "#2A1F10",
          700: "#1A130A",
          800: "#120D06",
          900: "#0A0804",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.4s ease forwards",
        "pulse-warm": "pulseWarm 2s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseWarm: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
