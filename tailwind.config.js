/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        clearview: {
          blue: "#0052CC",
          "blue-dark": "#003F9E",
          highlight: "#DEEBFF",
          green: "#006644",
          warning: "#974F0C",
          red: "#BF2600",
          text: "#0F172A",
          muted: "#334155",
          border: "#CBD5E1",
        },
      },
      borderRadius: {
        clearview: "8px",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
