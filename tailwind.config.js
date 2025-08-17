/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'monoton': ['Monoton', 'sans-serif'],
        'raleway': ['Raleway', 'sans-serif'],
      },
      backgroundImage: {
        'contactBg': "url('/src/assets/contact-back.jpg')",
        'homeBg': "url('/src/assets/homebg.png')",
        
      },
    },
  },
  plugins: [],
}