/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'electric-blue': '#00D4FF',
        'blue-mid': '#2E7DFF',
        'purple-light': '#8B5CF6',
        'purple-accent': '#A855F7',
        'surface': '#151420',
        'bg-base': '#0A0A0F',
        'text-primary': '#E8E8F0',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(0,212,255,0.35), 0 0 40px rgba(168,85,247,0.2)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(0,212,255,0.65), 0 0 70px rgba(168,85,247,0.4)',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
