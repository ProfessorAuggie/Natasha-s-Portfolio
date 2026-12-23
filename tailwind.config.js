/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { panel: "#060c12", accent: "var(--cyan)" },
      fontFamily: { heading: ["var(--display)"] },
    },
  },
};
