const flowbiteReact = require("flowbite-react/plugin/tailwindcss");

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    ".flowbite-react\\class-list.json"
    // Pastikan path ini mencakup folder sidebar kamu
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require(''),
    flowbiteReact
  ],
}