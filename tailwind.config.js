/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f2f4f7',
        cobalt: '#1338be',
        cobaltDeep: '#0f2d93',
        ink: '#0a0a0a',
        toon: {
          yellow: '#F2C94C',
          pink: '#D62839',
          blue: '#A9C7DC',
          green: '#B8D5A5',
          purple: '#C4B5FD',
          dark: '#171717',
          light: '#F5EFE3',
          orange: '#E8A36B'
        }
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'Arial Narrow', 'sans-serif'],
        body: ['"DM Sans"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 55px rgba(19,56,190,.14)',
        'comic': '6px 6px 0px 0px rgba(26, 26, 26, 1)',
        'comic-lg': '12px 12px 0px 0px rgba(26, 26, 26, 1)',
        'comic-hover': '2px 2px 0px 0px rgba(26, 26, 26, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        wobble: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'wobble': 'wobble 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
    },
  },
  plugins: [],
};

