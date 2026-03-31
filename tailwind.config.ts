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
        navy: {
          50: "#E8EEF4",
          100: "#C5D3E3",
          200: "#9FB5D0",
          300: "#7897BD",
          400: "#5A81AF",
          500: "#3C6BA1",
          600: "#2D5580",
          700: "#1B3A57",
          800: "#0F2B46",
          900: "#081C30",
          950: "#04101B",
        },
        orange: {
          50: "#FFF5E6",
          100: "#FFE6BF",
          200: "#FFD494",
          300: "#FFC268",
          400: "#FFB340",
          500: "#F7941D",
          600: "#E8720C",
          700: "#C45A06",
          800: "#9C4705",
          900: "#743504",
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #0F2B46 0%, #1B3A57 50%, #2D5580 100%)",
        "gradient-accent": "linear-gradient(135deg, #F7941D 0%, #FFB340 100%)",
        "gradient-hero": "linear-gradient(135deg, #0F2B46 0%, #1B3A57 100%)",
        "gradient-cta": "linear-gradient(135deg, #E8720C 0%, #F7941D 50%, #FFB340 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
