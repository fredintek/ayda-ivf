/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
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
        "breakpoint-900": "900px",
        "breakpoint-500": "500px",
      },
    },
  },
  plugins: [],
};
