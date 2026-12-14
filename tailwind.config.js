/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,css}'],
  darkMode: [
    'variant',
    [
      ':is(:root:has(> head > meta[name="color-scheme"][content="dark"]) &, :root:has(> head > meta[name="color-scheme"][content="dark"]) & *)',
      '@media (prefers-color-scheme: dark) { :is(:root:has(> head > meta[name="color-scheme"][content="light dark"]) &, :root:has(> head > meta[name="color-scheme"][content="light dark"]) & *) }',
    ],
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F2F6FB',
        surface: '#FAFCFF',
        ink: '#0E1C2C',
        muted: '#46596D',
        line: '#6C8095',
        navy: {
          DEFAULT: '#0B4A7F',
          deep: '#08365E',
        },
        accent: {
          DEFAULT: '#0B6AA8',
          bright: '#8CCBFF',
        },
        night: {
          DEFAULT: '#091421',
          raised: '#11243A',
          ink: '#E8F1FB',
          muted: '#AEC1D6',
          line: '#7089A4',
        },
        sky: {
          DEFAULT: '#7CC4FF',
          deep: '#5FB0F5',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
