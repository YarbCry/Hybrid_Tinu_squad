/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: { extend: { colors: {
    "bg": "#FFF0F6",
    "surface": "#FFFFFF",
    "line": "#F6C9DA",
    "ink": "#3B1030",
    "soft": "#5E3253",
    "muted": "#8A5F7E",
    "accent": "#D81B7A"
} } },
  plugins: [],
};
