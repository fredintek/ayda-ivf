/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        lato: ["var(--font-lato)", "sans-serif"],
      },
      colors: {
        "ayda-blue": "#98e0f2",
        "ayda-pink-dark": "#f46197",
        "ayda-pink-light": "#f08fb2",
        "ayda-dark": "#212529",
        "ayda-black": "#000",
        "ayda-white": "#fff",
        "ayda-gray-dark": "#595959",
        "ayda-gray-light": "#cecece",
      },
      screens: {
        "breaking-900": "900px",
      },
    },
  },
  plugins: [],
};
