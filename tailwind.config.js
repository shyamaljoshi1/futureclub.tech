/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#EDEEF2',
          dark: '#0B0D12',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#111318',
          2: '#F4F5F8',
          '2-dark': '#181B22',
        },
        ink: {
          DEFAULT: '#111318',
          2: '#3A3D46',
          muted: '#62666F',
          soft: '#8A8E98',
        },
        border: {
          light: '#E2E4EA',
          subtle: '#EEF0F3',
          dark: '#252832',
        },
        signal: {
          DEFAULT: '#2B59FF',
          hover: '#1F3FC2',
          mist: '#E6ECFF',
          sky: '#9DB7FF',
        },
      },
      fontFamily: {
        sans: ['"Urbanist"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        'bento': '28px',
        'card': '24px',
        'tile': '18px',
      },
    },
  },
  plugins: [],
};
