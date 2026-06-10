/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#FAF7F2",
        secondary: "#2B6CB0",
        dimWhite: "rgba(255, 255, 255, 0.7)",
        dimBlue: "rgba(43, 108, 176, 0.1)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        playfair: ["'Playfair Display'", "serif"],
      },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
};