import type { Config } from "tailwindcss";
import containerQueries from '@tailwindcss/container-queries';

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "noster-dark": "#0B0F14",
        "noster-accent1": "#4DA3FF",
        "noster-accent2": "#00D1B2",
        "noster-surface": "#E6EDF3",
        "brand-purple": "#423F92",
        "brand-blue": "#328BD9",
        "brand-cyan": "#4DA3FF",
        "tertiary-fixed": "#e2dfff",
        "secondary-fixed": "#d1e4ff",
        "surface-container": "#231d2b",
        "surface-container-low": "#1f1927",
        "inverse-primary": "#006a6a",
        "secondary-fixed-dim": "#9dcaff",
        "surface-tint": "#00dddd",
        "outline-variant": "#3b4949",
        "on-tertiary-fixed-variant": "#3f3c8f",
        "error-container": "#93000a",
        "on-secondary-fixed": "#001d36",
        "tertiary-container": "#dad7ff",
        "surface-variant": "#393241",
        "on-tertiary": "#282377",
        "on-tertiary-container": "#5856aa",
        "inverse-on-surface": "#342e3d",
        "on-secondary": "#003258",
        "surface-dim": "#17111e",
        "on-primary-container": "#006b6b",
        "on-primary": "#003737",
        "on-error-container": "#ffdad6",
        "primary-fixed-dim": "#00dddd",
        "on-surface": "#eadef2",
        "surface-container-lowest": "#110c19",
        "primary-fixed": "#45fafa",
        "error": "#ffb4ab",
        "tertiary": "#faf6ff",
        "surface-container-highest": "#393241",
        "surface-bright": "#3d3646",
        "on-primary-fixed": "#002020",
        "outline": "#849493",
        "surface": "#1E1826",
        "on-surface-variant": "#bacac9",
        "on-secondary-fixed-variant": "#00497c",
        "inverse-surface": "#eadef2",
        "on-tertiary-fixed": "#110563",
        "primary-container": "#38f2f2",
        "on-secondary-container": "#eff4ff",
        "secondary": "#9dcaff",
        "surface-container-high": "#2e2736",
        "tertiary-fixed-dim": "#c3c0ff",
        "primary": "#d8fffe",
        "secondary-container": "#0073bf",
        "on-error": "#690005",
        "on-background": "#eadef2",
        "on-primary-fixed-variant": "#004f50",
        "background": "#1E1826"
      },
      fontFamily: {
        headline: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-poppins)", "sans-serif"],
        label: ["var(--font-poppins)", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem"
      },
    },
  },
  plugins: [
    containerQueries
  ],
};
export default config;
