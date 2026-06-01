import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        warm: "#FAF7F2",
        cream: "#F7F3EB",
        sand: "#E5D9C8",
        "sand-deep": "#C9B8A3",
        "muted-blue": "#8FAFC4",
        teal: "#5E8F9B",
        aegean: "#6B93AA",
        ink: "#2A3542",
        "ink-muted": "#5C6B78",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
