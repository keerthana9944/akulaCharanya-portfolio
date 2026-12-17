/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B253A',
          900: '#071A29',
          800: '#0B253A',
          700: '#123654',
        },
        teal: {
          DEFAULT: '#087F8C',
          700: '#066670',
          600: '#087F8C',
          500: '#0C9AA9',
        },
        sage: {
          DEFAULT: '#DDECE7',
          50: '#F3F8F6',
          100: '#DDECE7',
          200: '#C4DDD5',
        },
        ivory: {
          DEFAULT: '#FAFAF7',
        },
        slate: {
          DEFAULT: '#64748B',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        editorial: '0 1px 2px rgba(11, 37, 58, 0.04), 0 12px 32px -12px rgba(11, 37, 58, 0.08)',
        subtle: '0 1px 3px rgba(11, 37, 58, 0.05)',
      },
    },
  },
  plugins: [],
};
