import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          yellow:       '#FFC205',
          'yellow-mid': '#FBCD2D',
          'yellow-light':'#FCE98B',
          'yellow-pale': '#FFFBEB',
          gray:         '#EDEDED',
          dark:         '#232323',
          'dark-80':    'rgba(35,35,35,0.8)',
        },
        ui: {
          bg:        '#F6F6F4',
          surface:   '#FFFFFF',
          text:      '#232323',
          text2:     '#5A5A55',
          text3:     '#9A9A94',
          border:    '#EDEDED',
          'border-md':'rgba(0,0,0,0.12)',
          red:       '#DC2626',
          'red-bg':  '#FEF2F2',
          green:     '#16A34A',
          'green-bg':'#F0FDF4',
        },
      },
      borderRadius: {
        dm:    '12px',
        'dm-sm': '8px',
        'dm-xs': '6px',
      },
    },
  },
  plugins: [],
}
export default config
