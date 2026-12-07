import type { Config } from "tailwindcss";


// Signal palette. Purple, violet, fuchsia and indigo are remapped so no page can render them.
const ink = { 50: "#f6f5f2", 100: "#ecebe6", 200: "#dbd9d2", 300: "#c1beb5", 400: "#99968d", 500: "#76736b", 600: "#5a5852", 700: "#44423e", 800: "#2b2a27", 900: "#1a1918", 950: "#0d0d0c" };
const signal = { 50: "#fff1ef", 100: "#ffdfdb", 200: "#ffc3bb", 300: "#ff978a", 400: "#fa6452", 500: "#ee3b28", 600: "#d4261d", 700: "#b01d17", 800: "#911c17", 900: "#781c18", 950: "#420a08" };
const steel = { 50: "#eef5f8", 100: "#d6e7ef", 200: "#b1d1df", 300: "#7fb2c9", 400: "#4d8fae", 500: "#327393", 600: "#285d79", 700: "#244d63", 800: "#234253", 900: "#213847", 950: "#13232e" };

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Onest", "system-ui", "-apple-system", "Segoe UI", "Roboto", "PingFang SC", "Microsoft YaHei", "sans-serif"],
        display: ["Unbounded", "Onest", "system-ui", "PingFang SC", "Microsoft YaHei", "sans-serif"],
      },
      colors: {
        gray: ink, slate: ink, zinc: ink, neutral: ink, stone: ink,
        purple: ink, violet: ink, fuchsia: ink, indigo: steel,
        blue: steel, sky: steel, cyan: steel,
        red: signal, rose: signal, pink: signal,
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
