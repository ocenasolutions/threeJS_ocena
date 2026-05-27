import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular"]
      },
      colors: {
        void: "#050302",
        carbon: "#0c0806",
        roast: "#1a100a",
        copper: "#b87448",
        brass: "#d4a86b",
        parchment: "#ede0cf",
        graphite: "#23201b"
      },
      boxShadow: {
        cinematic: "0 48px 140px rgba(0, 0, 0, 0.58)",
        ember: "0 0 80px rgba(184, 116, 72, 0.2)"
      }
    }
  },
  plugins: []
};

export default config;
