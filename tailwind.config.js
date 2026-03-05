/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF8800", // Odoo-inspired orange
          light: "#FFA733",
          dark: "#CC7000"
        },
        background: "#F8F9FA", // light gray
        card: "#FFFFFF",
        sidebar: "#FFF3E0"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
}
