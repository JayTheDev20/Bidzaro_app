/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF8C42",
          50: "#FFF4ED",
          100: "#FFE8DB",
          200: "#FFCFB3",
          300: "#FFB68B",
          400: "#FF9D63",
          500: "#FF8C42",
          600: "#FF6B0A",
          700: "#D15400",
          800: "#993D00",
          900: "#612700",
        },
      },
    },
  },
  plugins: [],
};
