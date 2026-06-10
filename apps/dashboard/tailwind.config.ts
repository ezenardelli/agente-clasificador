import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#07070f",
          surface: "#0d0d1c",
          elevated: "#131328",
          hover: "#17173a",
        },
        border: {
          subtle: "rgba(139, 92, 246, 0.08)",
          default: "rgba(139, 92, 246, 0.15)",
          strong: "rgba(139, 92, 246, 0.35)",
        },
        accent: {
          violet: "#7c3aed",
          purple: "#8b5cf6",
          cyan: "#06b6d4",
          teal: "#14b8a6",
        },
        ink: {
          primary: "#f0f0ff",
          secondary: "#9090b8",
          muted: "#55556a",
          disabled: "#3a3a52",
        },
        status: {
          bot: "#22c55e",
          manual: "#f59e0b",
          resolved: "#6b7280",
          thinking: "#8b5cf6",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 40%, #06b6d4 100%)",
        "gradient-brand-soft": "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.15) 100%)",
        "gradient-surface": "linear-gradient(180deg, #0d0d1c 0%, #09090f 100%)",
      },
      boxShadow: {
        "glow-violet": "0 0 20px rgba(124, 58, 237, 0.3), 0 0 40px rgba(124, 58, 237, 0.1)",
        "glow-cyan": "0 0 20px rgba(6, 182, 212, 0.3), 0 0 40px rgba(6, 182, 212, 0.1)",
        "glow-soft": "0 0 30px rgba(139, 92, 246, 0.15)",
        "card": "0 1px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.08)",
        "card-hover": "0 4px 20px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.2)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 10px rgba(124, 58, 237, 0.3)" },
          "100%": { boxShadow: "0 0 25px rgba(124, 58, 237, 0.6), 0 0 50px rgba(6, 182, 212, 0.2)" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
    },
  },
  plugins: [],
}

export default config
