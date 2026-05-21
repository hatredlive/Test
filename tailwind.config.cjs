/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
      },
      colors: {
        orange: {
          400: '#FF623E',
          500: '#FF623E',
        },
      },
      fontSize: {
        'display-xl': ['40px', { lineHeight: '56px', fontWeight: '700' }],
        'display-lg': ['36px', { lineHeight: '44px', fontWeight: '700' }],
        'display-2xl': ['48px', { lineHeight: '60px', fontWeight: '700' }],
        'display-3xl': ['56px', { lineHeight: '68px', fontWeight: '700' }],
        'display-xs': ['24px', { lineHeight: '36px', fontWeight: '700' }],
        'text-xl': ['20px', { lineHeight: '34px', fontWeight: '600' }],
        'text-lg': ['18px', { lineHeight: '32px', fontWeight: '500' }],
        'text-md': ['16px', { lineHeight: '30px', fontWeight: '500' }],
        'text-sm': ['14px', { lineHeight: '28px', fontWeight: '500' }],
      },
    },
  },
  plugins: [],
};
