/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      height: {
      
    'dvh': '100dvh', 
    },
    minHeight: {        // optional: for `min-h-dvh`
      'dvh': '100dvh',
    },
  },
  },
  plugins: [],
};
