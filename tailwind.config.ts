import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        dm: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "#09080A",
        "bg-2": "#111013",
        "bg-3": "#1A181C",
        gold: "#C9A76C",
        "gold-dim": "#8A6E42",
        text: "#EDE8E3",
        "text-muted": "#7A746E",
      },
      borderColor: {
        gold: "rgba(201, 167, 108, 0.15)",
        sub: "rgba(255, 255, 255, 0.05)",
      },
      transitionDuration: {
        "400": "400ms",
      },
    },
  },
  plugins: [],
};
export default config;
