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
        // Identidade visual: azul oscuro, verde suave e tons claros
        primary: {
          DEFAULT: "#1e3a5f",
          dark: "#152a45",
          light: "#2d5a8a",
        },
        accent: {
          DEFAULT: "#4a9b7f",
          light: "#6bb89a",
          soft: "#e8f5f0",
        },
        surface: {
          DEFAULT: "#f8fafb",
          muted: "#eef2f6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(30, 58, 95, 0.08)",
        card: "0 2px 12px rgba(30, 58, 95, 0.06)",
        hover: "0 8px 30px rgba(30, 58, 95, 0.12)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
