import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "corporate-dark": "#0F1419",
        "corporate-navy": "#1A2332",
        "corporate-slate": "#2D3E52",
        "corporate-accent": "#2563EB",
        "corporate-gold": "#D4AF37",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial"],
        display: ["system-ui"],
      },
      spacing: {
        section: "6rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
