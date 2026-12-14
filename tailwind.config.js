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
        paper: '#F2F4EF',
        surface: '#FAFBF8',
        ink: '#12211C',
        muted: '#4A5A54',
        line: '#6E7C75',
        pine: {
          DEFAULT: '#0F4A3A',
          deep: '#0B3A2E',
        },
        amber: {
          DEFAULT: '#9A5B10',
          bright: '#F0B45A',
        },
        night: {
          DEFAULT: '#0C1512',
          raised: '#12251F',
          ink: '#E9F0EA',
          muted: '#B7C8BF',
          line: '#7E9189',
        },
        mint: {
          DEFAULT: '#8AD4B4',
          deep: '#6FC09C',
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
