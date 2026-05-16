/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: "#f5f5f1", 2: "#ececdf" },
        ink:    "#0a0a0a",
        muted:  "#6b6b6b",
        line:   "#dcdcd2",
        accent: "#1d4cff",
      },
      fontFamily: {
        display: ['"IBM Plex Sans Condensed"', "system-ui", "sans-serif"],
        mono:    ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
