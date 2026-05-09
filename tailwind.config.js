/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        volt: '#CCFF00',
        magenta: '#FF00FF',
        cyan: '#00FFFF',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(204, 255, 0, 0.55), 0 0 64px rgba(255, 0, 255, 0.35)',
        'glow-strong':
          '0 0 36px rgba(204, 255, 0, 0.85), 0 0 96px rgba(0, 255, 255, 0.55)',
      },
    },
  },
  plugins: [],
};
