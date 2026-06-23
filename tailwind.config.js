/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15140F',
        sand: '#F4EFE6',
        gold: {
          50: '#FBF6E9',
          100: '#F4E6BE',
          300: '#E3C677',
          500: '#C9952B',
          600: '#AD7A1E',
          700: '#8A5F17',
        },
        teal: {
          500: '#0F4C45',
          600: '#0B3934',
        },
      },
      fontFamily: {
        latin: ['"Plus Jakarta Sans"', 'sans-serif'],
        arabic: ['"Cairo"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease forwards',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
