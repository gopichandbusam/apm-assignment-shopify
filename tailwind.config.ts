import type {Config} from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        shopify: {
          bg: "#F6F6F7",
          surface: "#FFFFFF",
          text: "#202223",
          secondary: "#6D7175",
          border: "#DADCE0",
          green: "#008060",
          "green-dark": "#005C45",
          yellow: "#B98900",
          red: "#D72C0D",
          hover: "#F1F2F3"
        }
      },
      boxShadow: {
        admin: "0 1px 0 rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.04)"
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
