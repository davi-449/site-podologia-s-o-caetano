/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#748c70", // Sage Green
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#e8ede7", // Light Sage
          foreground: "#292524",
        },
        background: "#fafaf9", // Warm Off-white
        foreground: "#292524", // Stone 800
        accent: {
          DEFAULT: "#d4a373", // Soft Sand/Gold
          foreground: "#ffffff",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      }
    },
  },
  plugins: [],
}