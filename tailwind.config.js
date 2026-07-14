/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#050816",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
        violet: "#915eff",
        cyan: "#4fd1c5"
      },
      boxShadow: {
        card: "0 35px 120px -15px rgba(145, 94, 255, 0.34)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(circle at 75% 25%, rgba(80, 55, 180, 0.30), transparent 36%), radial-gradient(circle at 15% 70%, rgba(79, 209, 197, 0.12), transparent 32%), linear-gradient(180deg, #050816 0%, #070b1d 100%)",
      },
    },
  },
  plugins: [],
};
