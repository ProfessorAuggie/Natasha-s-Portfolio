/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { panel: "var(--surface)", accent: "var(--accent)" },
    },
  },
};
