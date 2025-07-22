/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      darkMode: "class", // Activation du mode sombre via classe CSS
      colors: {
        primary: "#FF9900",
        secondary: "#F68B1E",
        dark: "#1A1A1A",
        light: "#F5F5F5",
      },
    },
  },
  plugins: [],
};