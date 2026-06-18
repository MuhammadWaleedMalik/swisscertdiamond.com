import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#a6dd90",
          "green-dark": "#7bc45e",
          "green-light": "#c8edba",
          gold: "#c8a96e",
          "gold-light": "#e2c99a",
          dark: "#1a1a1a",
          "dark-2": "#2d2d2d",
          gray: "#f5f5f0",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Cormorant Garamond'", "'Times New Roman'", "serif"],
        body: ["'Lato'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
