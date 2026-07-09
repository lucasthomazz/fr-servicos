/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "../../packages/ui/src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        subtle: "0 1px 2px rgba(15, 23, 42, 0.06), 0 10px 30px rgba(15, 23, 42, 0.04)",
      },
    },
  },
  plugins: [],
};
