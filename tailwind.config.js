/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(0, 0%, 100%)',
        'text': 'hsl(240, 10%, 10%)',
        'error': 'hsl(0, 84%, 60%)',
        'accent': 'hsl(142, 76%, 36%)',
        'border': 'hsl(240, 6%, 90%)',
        'primary': 'hsl(262, 83%, 58%)',
        'success': 'hsl(142, 76%, 36%)',
        'surface': 'hsl(240, 10%, 98%)',
        'warning': 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(240, 5%, 45%)',
        'primary-hover': 'hsl(262, 83%, 48%)',
        'surface-hover': 'hsl(240, 10%, 95%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 1px 3px hsla(240, 10%, 10%, 0.08), 0 2px 8px hsla(240, 10%, 10%, 0.04)',
        'input': '0 0 0 3px hsla(262, 83%, 58%, 0.1)',
        'card-hover': '0 4px 12px hsla(240, 10%, 10%, 0.12), 0 8px 24px hsla(240, 10%, 10%, 0.08)',
        'input-error': '0 0 0 3px hsla(0, 84%, 60%, 0.1)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      transitionTimingFunction: {
        'smart': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}