/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // ✅ scan all React files
    "./public/index.html"          // ✅ include public HTML
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
