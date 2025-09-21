/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        Vollkorn: ["Vollkorn"],
        noto: ["Noto Serif", "serif"],
         condiment: ['"Condiment"', 'cursive'],
         kalnia: ['"Kalnia"', 'sans-serif'],
        // example extra font
      },
    },
  },
  plugins: [],
}

