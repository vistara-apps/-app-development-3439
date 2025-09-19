/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 20%, 98%)',
        'accent': 'hsl(170, 70%, 45%)',
        'primary': 'hsl(210, 90%, 50%)',
        'surface': 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(220, 30%, 15%)',
        'text-secondary': 'hsl(220, 15%, 45%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 30%, 10%, 0.08)',
        'modal': '0 16px 32px hsla(220, 30%, 10%, 0.16)',
      },
    },
  },
  plugins: [],
}