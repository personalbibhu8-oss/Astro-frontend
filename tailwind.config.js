/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#0D0E1F',
          light: '#12132A',
          card: '#181A36',
        },
        gold: {
          DEFAULT: '#D4A24C',
          light: '#E8C173',
          dim: '#8A6E3A',
        },
        mist: {
          DEFAULT: '#F1EEF7',
          dim: '#B8B2CC',
        },
        violet: {
          DEFAULT: '#6B6486',
          deep: '#3D3A5C',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
