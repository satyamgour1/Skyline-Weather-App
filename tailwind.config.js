/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        midnight: "#0A0F2C",
        "midnight-2": "#121935",
        dawn: "#FF8F6B",
        cobalt: "#3D5AFE",
        aqua: "#22D3EE",
        mist: "#EAF1FF",
        solar: "#FFB443",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fade-up": {
          from: { opacity: 0, transform: "translateY(16px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "arc-draw": {
          from: { strokeDashoffset: 220 },
          to: { strokeDashoffset: 0 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease forwards",
        "arc-draw": "arc-draw 1.4s ease forwards",
        shimmer: "shimmer 1.6s linear infinite",
      },
      boxShadow: {
        glass: "0 12px 40px rgba(6, 12, 40, 0.25)",
      },
    },
  },
  plugins: [],
};
