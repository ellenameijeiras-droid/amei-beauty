import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", ".never-dark"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F4",
        "rose-soft": "#F5EBE8",
        surface: "#FFFFFF",
        sage: {
          DEFAULT: "#98A988",
          hover: "#849673",
          light: "#EBF0E6",
        },
        clay: {
          DEFAULT: "#CE9277",
          hover: "#BA7E63",
          light: "#F8ECE7",
        },
        taupe: {
          DEFAULT: "#C8B3A4",
          light: "#EDE5DF",
        },
        graphite: {
          DEFAULT: "#3A3A38",
          muted: "#6E6C68",
        },
      },
      fontFamily: {
        serif: ["Georgia", "serif"],
        sans: ["system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
