import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1A5C2E",
        primaryDark: "#10381D",
        bg: "#F7F8F6",
        surface: "#FFFFFF",
        scanBg: "#12170F",
        success: "#1A5C2E",
        successBg: "#E7F2EA",
        danger: "#C0392B",
        dangerBg: "#FBEEEC",
        warning: "#E8A33D",
        warningBg: "#FCF5EA",
        warningText: "#9A6B10",
        ink: "#0F100F",
        inkSoft: "#5C5E5B",
        inkFaint: "#BFC1BE",
        accentScan: "#5BE07A",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderColor: {
        hairline: "rgba(0,0,0,0.10)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04)",
        float: "0 30px 60px rgba(10,30,18,0.22)",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
