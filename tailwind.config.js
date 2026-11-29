/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./scripts/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    screens: {
      'xs': '360px',
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        cream: 'var(--cream, #FBF5EA)',
        paper: 'var(--paper, #FFFDF8)',
        charcoal: 'var(--charcoal, #1E1A17)',
        tomato: 'var(--tomato, #C8321F)',
        orange: 'var(--orange, #E8892B)',
        leaf: 'var(--leaf, #4F6B3A)',
        sand: 'var(--sand, #EADFCB)',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
        'card-lg': '24px',
      },
      boxShadow: {
        'warm-sm': '0 2px 8px -2px rgba(30, 26, 23, 0.05), 0 1px 4px -1px rgba(30, 26, 23, 0.03)',
        'warm': '0 8px 24px -4px rgba(30, 26, 23, 0.08), 0 2px 6px -1px rgba(30, 26, 23, 0.04)',
        'warm-lg': '0 16px 36px -6px rgba(30, 26, 23, 0.12), 0 4px 12px -2px rgba(30, 26, 23, 0.06)',
        'card': '0 1px 3px rgba(30, 26, 23, 0.04), 0 6px 16px -2px rgba(30, 26, 23, 0.06)',
        'card-hover': '0 2px 6px rgba(30, 26, 23, 0.05), 0 16px 32px -4px rgba(30, 26, 23, 0.10)',
      },
    },
  },
  plugins: [],
}
