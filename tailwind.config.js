/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#212121',
        near: '#17171c',
        green: {
          DEFAULT: '#003c33',
          wash: '#edfce9',
        },
        coral: {
          DEFAULT: '#ff7759',
          soft: '#ffad9b',
        },
        stone: '#eeece7',
        slate: {
          muted: '#93939f',
          mid: '#75758a',
        },
        hairline: '#d9d9dd',
        border: '#e5e7eb',
        'blue-wash': '#f1f5ff',
        'action-blue': '#1863dc',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Unica77', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'CohereMono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        pill: '32px',
      },
    },
  },
  plugins: [],
};
