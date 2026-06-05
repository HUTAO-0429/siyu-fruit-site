import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: "#2f7d4f",
        peel: "#f5b544",
        pulp: "#f47f5a",
        rind: "#dff0d7",
        ink: "#203126"
      },
      boxShadow: {
        soft: "0 10px 26px rgba(32, 49, 38, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
