/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./login.html",
    "./dashboard.html",
    "./script.js",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f59e0b",
        dark: "#030712",
        card: "#111827",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
}