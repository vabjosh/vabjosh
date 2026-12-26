module.exports = {
  darkMode: "class",
  presets: [require("@medusajs/ui-preset")],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
    "../../node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tantu: {
          purple: {
            50: "#F5F0F7",
            100: "#EAE0EF",
            200: "#D5C1DF",
            300: "#B893C7",
            400: "#9B65AF",
            500: "#6B2D7B",
            600: "#5B2068",
            700: "#4A154B",
            800: "#3D1140",
            900: "#2D0B30",
          },
          gold: {
            50: "#FDF8ED",
            100: "#FAF0D4",
            200: "#F5E1A9",
            300: "#E8C95C",
            400: "#D4AF37",
            500: "#C49A2C",
            600: "#A67C1E",
            700: "#7D5D17",
            800: "#5A4210",
            900: "#3D2D0B",
          },
          cream: {
            50: "#FFFDF9",
            100: "#FFF9F0",
            200: "#FDF3E4",
            300: "#F5EDE4",
            400: "#EDE3D6",
            500: "#DDD0BF",
          },
          maroon: {
            500: "#8B2323",
            600: "#731C1C",
            700: "#5C1515",
          },
        },
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xsmall": "320px",
        xsmall: "512px",
        small: "1024px",
        medium: "1280px",
        large: "1440px",
        xlarge: "1680px",
        "2xlarge": "1920px",
      },
      fontFamily: {
        sans: [
          "var(--font-noto-sans)",
          "var(--font-noto-sans-devanagari)",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "Georgia",
          "Cambria",
          "Times New Roman",
          "Times",
          "serif",
        ],
      },
      keyframes: {
        "accordion-open": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-close": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-open": "accordion-open 0.3s ease-out",
        "accordion-close": "accordion-close 0.3s ease-out",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
}
