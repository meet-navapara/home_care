/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      keyframes: {
        slideToggle: {
          "0%, 100%": { left: "0.125rem" }, // 0.5px = 0.125rem approx
          "50%": { left: "1.25rem" }, // 20px = 1.25rem
        },
      },
      animation: {
        slideToggle: "slideToggle 1.5s linear infinite",
      },
    },
  },
  plugins: [],
};
