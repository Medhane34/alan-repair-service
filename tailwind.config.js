import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './types/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Archivo for "Sturdy" headers, Inter for clean body text
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        heading: ["var(--font-archivo)", "sans-serif"],
      },
      colors: {
        /* ---------- BRAND COLORS (Safety Yellow + Deep Navy) ---------- */
        brand: {
          // Safety Yellow - Visibility and Action
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24", // **DEFAULT** - Main Brand color
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        secondary: {
          // Trust Navy - Stability and Professionalism
          50: "#f1f5f9",
          100: "#e2e8f0",
          200: "#cbd5e1",
          300: "#94a3b8",
          400: "#64748b",
          500: "#475569",
          600: "#334155",
          700: "#1e293b", // **DEFAULT** - Dark Navy headers
          800: "#0f172a", // Charcoal Backgrounds
          900: "#020617",
        },
        /* UI State Colors */
        danger: "#e11d48", // Emergency Red
        surface: {
          light: "#ffffff",
          off: "#f8fafc",   // Section backgrounds
          dark: "#0f172a",  // Dark mode cards
        }
      },

      /* ---------- RESPONSIVENESS (Mobile-First) ---------- */
      screens: {
        xs: "480px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },

      /* ---------- CUSTOM TYPOGRAPHY ---------- */
      fontSize: {
        'hero': [
          '3.5rem', // 56px
          { lineHeight: '1.1', fontWeight: '800', letterSpacing: '-0.02em' }
        ],
        'section-title': [
          '2.25rem', // 36px
          { lineHeight: '2.5rem', fontWeight: '700', letterSpacing: '-0.01em' }
        ],
      },

      /* ---------- SHADOWS & RADII ---------- */
      boxShadow: {
        'industrial': '0 4px 0px 0px rgba(15, 23, 42, 0.1)', // Flat "sturdy" shadow
        'card': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'handy': '12px', // Your design system standard
      },

      /* ---------- FRAMER MOTION OPTIMIZED ANIMATIONS ---------- */
      animation: {
        "entrance": "entrance 0.6s cubic-bezier(0.2, 0, 0.2, 1) forwards",
        "emergency-pulse": "emergencyPulse 2s infinite",
      },
      keyframes: {
        entrance: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        emergencyPulse: {
          "0%": { boxShadow: "0 0 0 0px rgba(225, 29, 72, 0.4)" },
          "70%": { boxShadow: "0 0 0 15px rgba(225, 29, 72, 0)" },
          "100%": { boxShadow: "0 0 0 0px rgba(225, 29, 72, 0)" },
        }
      }
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: "#fbbf24",
              foreground: "#1e293b",
            },
            secondary: {
              DEFAULT: "#1e293b",
              foreground: "#ffffff",
            }
          }
        },
        dark: {
          colors: {
            primary: {
              DEFAULT: "#fbbf24",
              foreground: "#0f172a",
            },
            background: "#0f172a",
          }
        }
      }
    })
  ],
};

module.exports = config;