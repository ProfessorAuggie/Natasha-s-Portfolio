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
          yellow: '#FFDE00',
          pink: '#FF3864',
          blue: '#00C3FF',
          green: '#00E676',
          purple: '#B388FF',
          dark: '#1A1A1A',
          light: '#F4F4F0',
          orange: '#FF914D'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        script: ['Pinyon Script', 'cursive'],
        heading: ['"Fredoka One"', 'cursive'],
        body: ['"Space Mono"', 'monospace'],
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

