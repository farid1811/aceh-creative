import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F6F0",
        surface: "#FFFFFF",
        ink: "#161513",
        muted: "#595751",
        line: "#E3DFD3",
        emerald: {
          DEFAULT: "#124534",
          hover: "#0C3125",
          tint: "#EAF2EE",
          line: "#C2D6CC",
        },
        gold: "#C89B3C",
        terracotta: "#8F2D24",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
};

export default config;
