/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FFF8EE',
          200: '#FFEFD4',
          300: '#FFE2B3',
          400: '#FFD08A',
          500: '#FFC06A',
          600: '#F0A040',
          700: '#D08020',
          800: '#A06018',
          900: '#7A4810',
        },
        rose: {
          50: '#FFF5F7',
          100: '#FFE8ED',
          200: '#FFCCD8',
          300: '#FFB3C4',
          400: '#FF8FA3',
          500: '#E8708A',
          600: '#C44D6C',
          700: '#9D3450',
          800: '#7A2840',
          900: '#5C1E32',
        },
        warm: {
          50: '#FDFBF7',
          100: '#FAF5ED',
          200: '#F5EBDA',
          300: '#EDDCC0',
          400: '#E0C89E',
          500: '#C9A872',
          600: '#B08D55',
          700: '#8E6F40',
          800: '#6B5330',
          900: '#4A3920',
        },
        bakery: {
          bg: '#FFFDF9',
          text: '#3D2C1E',
          muted: '#8B7355',
          accent: '#E8708A',
          gold: '#C9A872',
          dark: '#2A1F14',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
