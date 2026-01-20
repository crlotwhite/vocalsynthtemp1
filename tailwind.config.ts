import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#0f1115",
        panelBorder: "#1f2430",
        accent: "#22c55e",
        surface: "#131722",
        surfaceMuted: "#1a1f2e"
      }
    }
  },
  plugins: []
};

export default config;
