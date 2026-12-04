/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: { extend: { colors: {
    "bg": "#f2f2f7",
    "surface": "#FFFFFF",
    "line": "#d1d1d6",
    "ink": "#1c1c1e",
    "soft": "#3a3a3c",
    "muted": "#8e8e93",
    "accent": "#007aff"
} } },
  plugins: [],
};
