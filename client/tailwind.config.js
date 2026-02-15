/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B5FFF",
          dark: "#0D3B8A"
        },
        accent: "#00A3A3",
        surface: "#F7F9FC",
        card: "#FFFFFF",
        text: {
          DEFAULT: "#1C2430",
          muted: "#5B6678"
        },
        border: "#D7DEEA",
        success: "#1E9E63",
        warning: "#D48A00",
        error: "#C0392B",
        info: "#2D7FF9"
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"]
      }
    }
  },
  plugins: []
};