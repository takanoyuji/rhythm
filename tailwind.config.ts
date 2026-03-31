import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#fafaf8",
        fg: "#1a1a18",
        muted: "#6b6b65",
        accent: "#E91E78",
        accent2: "#ff4d94",
        "card": "#ffffff",
        "border-color": "#e8e6e0",
        "section-bg": "#f3f2ee",
      },
      fontFamily: {
        jp: ["var(--font-noto)", "sans-serif"],
        en: ["var(--font-outfit)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
