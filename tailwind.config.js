/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0c0e12",
        surface: "#111318",
        "surface-dim": "#111318",
        "surface-bright": "#37393e",
        "surface-container-lowest": "#0c0e12",
        "surface-container-low": "#1a1c20",
        "surface-container": "#1e2024",
        "surface-container-high": "#282a2e",
        "surface-container-highest": "#333539",
        "surface-variant": "#333539",
        "surface-tint": "#47d6ff",

        "on-background": "#e2e2e8",
        "on-surface": "#e2e2e8",
        "on-surface-variant": "#bbc9cf",
        "inverse-surface": "#e2e2e8",
        "inverse-on-surface": "#2f3035",

        primary: "#a5e7ff",
        "primary-container": "#00d2ff",
        "primary-fixed": "#b6ebff",
        "primary-fixed-dim": "#47d6ff",
        "on-primary": "#003543",
        "on-primary-container": "#00566a",
        "inverse-primary": "#00677f",

        secondary: "#fface8",
        "secondary-container": "#ff24e4",
        "secondary-fixed": "#ffd7f0",
        "secondary-fixed-dim": "#fface8",
        "on-secondary": "#5e0053",
        "on-secondary-container": "#520049",

        tertiary: "#38ff13",
        "tertiary-container": "#29df00",
        "tertiary-fixed": "#79ff5b",
        "tertiary-fixed-dim": "#2ae500",
        "on-tertiary": "#053900",
        "on-tertiary-container": "#0c5c00",

        outline: "#859399",
        "outline-variant": "#3c494e",

        error: "#ffb4ab",
        "error-container": "#93000a",
        "on-error": "#690005",
        "on-error-container": "#ffdad6",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        headline: ["Lexend", "sans-serif"],
        display: ["Lexend", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      spacing: {
        unit: "8px",
        gutter: "24px",
        "margin-mobile": "20px",
        "margin-desktop": "80px",
        "section-padding": "120px",
      },
      borderRadius: {
        card: "16px",
        container: "24px",
        pill: "9999px",
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 210, 255, 0.4)',
        'neon-magenta': '0 0 20px rgba(255, 36, 228, 0.4)',
        'neon-green': '0 0 20px rgba(56, 255, 19, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
