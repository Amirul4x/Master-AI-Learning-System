/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors from Figma design
        primary: {
          DEFAULT: '#178C8C',
          light: '#2C7575',
          dark: '#0E8585',
        },
        accent: {
          DEFAULT: '#F8B828',
          light: '#C9C600',
        },
        text: {
          DEFAULT: '#000000',
          secondary: '#444444',
          light: '#007E7E',
        },
        background: {
          DEFAULT: '#FFFFFF',
          light: 'rgba(23, 140, 140, 0.05)',
          gray: 'rgba(217, 217, 217, 0.2)',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'custom': '50px',
        'card': '8px',
      },
      boxShadow: {
        'text': '10px 10px 50px 0px rgba(5, 3, 3, 0.2)',
      },
    },
  },
  plugins: [],
}
