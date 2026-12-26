/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.{html,ejs}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff5f5",
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#ffffff",
          500: "#e31c5f",
          600: "#bd1e59",
          700: "#222222",
          800: "#717171",
          900: "#111827",
        },
      },
    },
  },
  plugins: [],
};
