import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 60px rgba(15, 39, 67, 0.08)",
      },
      colors: {
        brand: {
          navy: "#0f2743",
          teal: "#2bb6a8",
          coral: "#ff7657",
          amber: "#ffca73",
          mist: "#eef4ff",
        },
      },
    },
  },
  plugins: [],
};

export default config;

