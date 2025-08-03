import { type Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563eb",  // azul-600 do Tailwind
          foreground: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};

export default config;
