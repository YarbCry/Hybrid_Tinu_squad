/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: { extend: { colors: {
    "bg": "#DFF3E6",
    "surface": "#FFFFFF",
    "line": "#1B1B1F",
    "ink": "#1B1B1F",
    "soft": "#34343B",
    "muted": "#5B5B66",
    "accent": "#6C3BFF"
} } },
  plugins: [],
};
