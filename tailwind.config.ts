import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        plum: { 950: "#221207", 900: "#3A2415", 800: "#4A2E1F", 700: "#5C3A26", 600: "#6E472F", 100: "#EAD9C8", 50: "#F7F0E7" },
        gold: { 300: "#E8C98A", 400: "#D9A85C", 500: "#C08A3E", 600: "#9A6B2E" },
        ivory: { DEFAULT: "#FBF7F0", deep: "#F3EAD9", card: "#FFFFFF" },
        ink: { DEFAULT: "#2A1C11", soft: "#3D2C1D", muted: "#7A6A58" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      animation: { marquee: "marquee 26s linear infinite" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
