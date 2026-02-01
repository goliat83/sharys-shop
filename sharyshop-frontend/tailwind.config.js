/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    fontFamily: {
      'serif': ['Outfit', 'sans-serif'],
      'sans': ['DM Sans', 'sans-serif'],
    },
    extend: {
      colors: {
        'primary': '#1a472a',
        'primary-dark': '#143d23',
        'primary-light': '#2d5a3d',
        'accent': '#d4a574',
        'accent-dark': '#c4955d',
        'accent-light': '#e4b584',
        'background': '#f5f9f6',
        'background-dark': '#e8f0ea',
      },
    },
    screens: {
      'sm': '576px',
      'md': '768px',
      'lg': '992px',
      'xl': '1200px',
      '2xl': '1400px',
      '3xl': '1700px',
    },
  },
  corePlugins: {
    container: false,
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.container': {
          maxWidth: '100%',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          '@screen sm': {
            maxWidth: '540px',
          },
          '@screen md': {
            maxWidth: '720px',
          },
          '@screen lg': {
            maxWidth: '960px',
          },
          '@screen xl': {
            maxWidth: '1140px',
          },
          '@screen 2xl': {
            maxWidth: '1320px',
          },
        },
      });
    },
  ],
}
