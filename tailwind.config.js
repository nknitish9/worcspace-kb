/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4F46E5",
          hover:   "#4338CA",
          light:   "#EEF2FF",
        },
        secondary: {
          DEFAULT: "#1E1B4B",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "slide-in": {
          from: { transform: "translateX(40px)", opacity: "0" },
          to:   { transform: "translateX(0)",    opacity: "1" },
        },
      },
      animation: {
        "fade-in":  "fade-in 0.2s ease",
        "slide-in": "slide-in 0.25s cubic-bezier(0.4,0,0.2,1)",
      },
    },
  },
  plugins: [],
};
