/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-container-high": "#2a2a2a",
        "surface-bright": "#3a3939",
        "on-primary-fixed": "#002022",
        "secondary-fixed": "#ffdbd0",
        "surface-dim": "#131313",
        "on-primary": "#00363a",
        "surface": "#131313",
        "tertiary-container": "#fed83a",
        "secondary-container": "#ff571a",
        "on-surface-variant": "#b9cacb",
        "on-background": "#e5e2e1",
        "tertiary-fixed-dim": "#e8c423",
        "inverse-primary": "#00696f",
        "on-primary-container": "#006a71",
        "on-secondary-fixed-variant": "#852400",
        "error-container": "#93000a",
        "outline-variant": "#3a494b",
        "secondary": "#ffb59e",
        "tertiary": "#fff6e4",
        "primary": "#e1fdff",
        "on-secondary": "#5e1700",
        "on-tertiary-fixed-variant": "#554500",
        "primary-fixed-dim": "#00dbe7",
        "inverse-surface": "#e5e2e1",
        "on-primary-fixed-variant": "#004f54",
        "on-tertiary-fixed": "#221b00",
        "on-tertiary-container": "#725e00",
        "on-secondary-fixed": "#3a0b00",
        "on-secondary-container": "#521300",
        "outline": "#849495",
        "surface-container-highest": "#353534",
        "surface-container-low": "#1c1b1b",
        "tertiary-fixed": "#ffe173",
        "surface-container": "#201f1f",
        "on-error-container": "#ffdad6",
        "secondary-fixed-dim": "#ffb59e",
        "surface-container-lowest": "#0e0e0e",
        "inverse-on-surface": "#313030",
        "error": "#ffb4ab",
        "background": "#131313",
        "surface-tint": "#00dbe7",
        "on-surface": "#e5e2e1",
        "on-tertiary": "#3b2f00",
        "surface-variant": "#353534",
        "primary-container": "#00f2ff",
        "primary-fixed": "#74f5ff",
        "on-error": "#690005"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Space Grotesk", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Space Grotesk", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: [],
}
