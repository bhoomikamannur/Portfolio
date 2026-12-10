import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7EEE1",
        paper: "#FDF8F0",
        ink: "#2A211C",
        muted: "#5F5249",
        line: "#DCCDB9",
        terracotta: "#C56A4D", // decoration and large shapes
        clay: "#9A4A32", // terracotta for small text (contrast safe)
        forest: "#2E4438",
        violet: "#6C5A8E",
        wine: "#6F2B3F",
        accent: "var(--accent)", // set per case study
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        label: ['"Syne Variable"', "system-ui", "sans-serif"],
        body: ['"Literata Variable"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
