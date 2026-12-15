import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Biru navy: warna seragam dan tinta
        navy: {
          50: '#F3F6FC',
          100: '#E5EBF7',
          200: '#CBD6EE',
          300: '#A3B5DD',
          400: '#7790C8',
          500: '#506DAD',
          600: '#3A5391',
          700: '#2B4073',
          800: '#1D2F5C',
          900: '#14214A',
          950: '#0A1332',
        },
        // Kuning kapur dan pensil
        sun: {
          50: '#FFFBEB',
          100: '#FFF2C2',
          200: '#FFE48A',
          300: '#FFD65C',
          400: '#FFC531',
          500: '#F2AC0A',
          600: '#C98A00',
          700: '#8A5E00',
        },
        paper: '#F4F7FC',
        pen: '#C23B3B', // tinta pena merah guru
        ok: '#14805A',
      },
      fontFamily: {
        sans: ['"Figtree Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Literata Variable"', 'Georgia', 'ui-serif', 'serif'],
        hand: ['"Caveat Variable"', 'cursive'],
      },
      boxShadow: {
        panel: '0 1px 0 rgba(10,19,50,.04), 0 24px 48px -24px rgba(10,19,50,.28)',
      },
      keyframes: {
        pop: {
          '0%': { opacity: '0', transform: 'scale(.4)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        isi: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        pop: 'pop .4s cubic-bezier(.2,.8,.2,1) both',
        isi: 'isi 1.5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
