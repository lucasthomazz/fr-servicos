import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        primary: "var(--primary)",
        "primary-dark": "var(--primary-dark)",
        "gray-light": "var(--gray-light)",
        line: "var(--gray)",
        whatsapp: "var(--whatsapp)",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(5, 43, 99, 0.09)",
        glow: "0 16px 40px rgba(10, 77, 168, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
