/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "node_modules/flowbite-vue/**/*.{js,jsx,ts,tsx,vue}",
    "node_modules/flowbite/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{vue,js,ts,jsx,tsx}", // Ensure your source files are included
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          25: "#FCFCFD",
          50: "#F9FAFB",
          100: "#E9E9E9",
          200: "#EAECF0",
          300: "#D0D5DD",
          500: "#667085",
          600: "#475467",
          700: "#344054",
          800: "#182230",
          900: "#101828",
        },
        orange: {
          50: "#FFF4ED",
          100: "#FEF6EE",
          400: "#FF692E",
          800: "#EF6C00",
        },
        green: {
          50: "#ECFDF3",
          200: "#ABEFC6",
          400: "#47CD89",
          700: "#067647",
        },
        teal: {
          300: "#7899A0",
        },
        brown: {
          50: "#FEF6EE",
          100: "#F9DBAF",
          400: "#B93815",
        },
        lilac: {
          50: "#F4F3FF",
          100: "#D9D6FE",
          400: "#5925DC",
        },
      },
    },
  },
  plugins: [require("flowbite/plugin")],
};
