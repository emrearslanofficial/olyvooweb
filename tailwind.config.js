/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#090A0D",
        canvasAlt: "#0D0F14",
        surface: "#12141A",
        surfaceElevated: "#1C2029",
        borderSlate: "#262B36",
        klein: "#0047FF",
        brandBlue: "#2E6BFF",
        brandBlueLight: "#60A5FA",
        brandBlueHover: "#1D56E8",
        gold: "#E5B44A",
        coral: "#FF4D6D",
        emerald: "#10B981",
        ink: "#F3F5F8",
        inkMuted: "#8E95A4",
        inkSubtle: "#646C7C",
      },
      fontFamily: {
        inter: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 32px -4px rgba(0, 0, 0, 0.52)",
        cardHover: "0 20px 48px -6px rgba(0, 0, 0, 0.72), 0 0 36px rgba(46, 107, 255, 0.14)",
        glowBlue: "0 10px 30px rgba(46, 107, 255, 0.36)",
        glowGold: "0 10px 28px rgba(229, 180, 74, 0.22)",
        subtle: "0 1px 3px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};
