/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  theme: {
    extend: {},
    fontFamily:{
      custom: ['Lato'],
      main: ['Koh Santepheap'],
      pop: ['Poppins']
    }
  },
  plugins: [],
}

