import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      colors: {
        navy: {
          50: "#e8edf5",
          100: "#c5d0e6",
          200: "#9fb0d6",
          300: "#7890c5",
          400: "#5c78ba",
          500: "#3f60ae",
          600: "#2d4d9c",
          700: "#1e3a84",
          800: "#0f2860",
          900: "#0A1628",
          950: "#060e1a",
        },
        gold: {
          50: "#fef9ec",
          100: "#fdf0ca",
          200: "#fbe090",
          300: "#f8cc56",
          400: "#F5A623",
          500: "#e8900d",
          600: "#cb7009",
          700: "#a6530b",
          800: "#874110",
          900: "#6f3510",
        },
        emerald: {
          50: "#e6fff9",
          100: "#b3ffee",
          200: "#66ffdd",
          300: "#1affcc",
          400: "#00e6b8",
          500: "#00C896",
          600: "#00a67c",
          700: "#008564",
          800: "#00634b",
          900: "#004233",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-pattern":
          "linear-gradient(135deg, #0A1628 0%, #1e3a84 50%, #0A1628 100%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "shimmer": "shimmer 1.5s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "glow-gold": "0 0 30px rgba(245, 166, 35, 0.3)",
        "glow-emerald": "0 0 30px rgba(0, 200, 150, 0.3)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
