/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    // Design system components
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design System Color Palette
        primary: "#059669",
        "on-primary": "#FFFFFF",
        secondary: "#10B981",
        accent: "#D97706",
        background: "#ECFDF5",
        foreground: "#0F172A",
        muted: "#F0F8F6",
        border: "#E1F2ED",
        destructive: "#DC2626",
        ring: "#059669",
        // Spacing tokens
        space: {
          xs: "0.25rem",
          sm: "0.5rem",
          md: "1rem",
          lg: "1.5rem",
          xl: "2rem",
          "2xl": "3rem",
          "3xl": "4rem",
        },
        // Shadow depths
        shadow: {
          sm: "0 1px 2px rgba(0,0,0,0.05)",
          md: "0 4px 6px rgba(0,0,0,0.1)",
          lg: "0 10px 15px rgba(0,0,0,0.1)",
          xl: "0 20px 25px rgba(0,0,0,0.15)",
        },
      },
      fontFamily: {
        sans: ["Nunito Sans", "sans-serif"],
        display: ["Rubik", "sans-serif"],
      },
      borderRadius: {
        md: "12px",
        lg: "16px",
      },
    },
  },
  plugins: [require("daisyui")],
}