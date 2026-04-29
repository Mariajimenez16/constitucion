import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          purple:      '#7c5cbf',
          'purple-light': '#ede8f8',
          pink:        '#e87dac',
          'pink-light': '#fce8f3',
          teal:        '#4db8a0',
          'teal-light': '#e0f5f0',
          amber:       '#f5a623',
          'amber-light': '#fef3e2',
          coral:       '#f07070',
          'coral-light': '#fdeaea',
          blue:        '#5b8dee',
          'blue-light': '#eaf0fd',
          dark:        '#2d1b69',
          muted:       '#7b68a0',
        },
      },
      borderRadius: {
        xl:  '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        card:  '0 2px 12px rgba(124,92,191,0.08)',
        modal: '0 24px 60px rgba(44,27,105,0.25)',
      },
      animation: {
        'slide-in':  'slideIn 0.3s ease',
        'fade-in':   'fadeIn 0.25s ease',
        'bounce-sm': 'bounceSm 0.4s ease',
      },
      keyframes: {
        slideIn:  { from: { opacity: '0', transform: 'translateX(20px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        fadeIn:   { from: { opacity: '0', transform: 'translateY(8px)'  }, to: { opacity: '1', transform: 'translateY(0)' } },
        bounceSm: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.04)' } },
      },
    },
  },
  plugins: [],
}
export default config
