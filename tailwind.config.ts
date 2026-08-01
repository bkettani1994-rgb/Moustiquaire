import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#8BC53F",
          50: "#F3FAEA",
          100: "#E5F4D3",
          200: "#CCE9A9",
          300: "#B0DD7C",
          400: "#9CD35C",
          500: "#8BC53F",
          600: "#71A631",
          700: "#578027",
          800: "#3F5C1C",
          900: "#2A3D13",
        },
        ink: {
          DEFAULT: "#12140F",
          50: "#F7F7F6",
          100: "#EDEEEA",
          200: "#D9DAD3",
          300: "#B4B6AB",
          400: "#82857A",
          500: "#5B5E52",
          600: "#43453C",
          700: "#302F29",
          800: "#201F1B",
          900: "#12140F",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(18, 20, 15, 0.04), 0 8px 24px rgba(18, 20, 15, 0.06)",
        card: "0 1px 2px rgba(18,20,15,0.04), 0 12px 32px -8px rgba(18,20,15,0.10)",
        lift: "0 24px 48px -12px rgba(18,20,15,0.18)",
        glow: "0 0 0 4px rgba(139, 197, 63, 0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "4xl": "2rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 2.2s linear infinite",
        float: "float 5s ease-in-out infinite",
        pulseSoft: "pulseSoft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
