/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--brand) / <alpha-value>)',
          hover: 'rgb(var(--brand-hover) / <alpha-value>)',
          deep: 'rgb(var(--brand-deep) / <alpha-value>)',
          leaf: '#2E9B47',
          plum: '#5F3F6E',
          warm: '#CAA176',
        },
        canvas: 'rgb(var(--bg-canvas) / <alpha-value>)',
        panel: 'rgb(var(--bg-panel) / <alpha-value>)',
        card: 'rgb(var(--bg-card) / <alpha-value>)',
        'card-hover': 'rgb(var(--bg-card-hover) / <alpha-value>)',
        line: 'rgb(var(--border-line) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--text-primary) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
          soft: 'rgb(var(--text-soft) / <alpha-value>)',
        },
        // Legacy aliases kept so admin pages stay styled
        spice: {
          red: '#D61702',
          darkred: '#8B1A10',
          gold: '#FF5B37',
          amber: '#FF7252',
          cream: '#F5F5F5',
          brown: '#191919',
          darkbrown: '#0D0D0D',
          orange: '#FF5B37',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 8px 28px rgba(255, 91, 55, 0.30)' },
          '50%': { boxShadow: '0 12px 38px rgba(255, 91, 55, 0.55)' },
        },
      },
    },
  },
  plugins: [],
};
