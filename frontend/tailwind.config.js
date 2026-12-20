/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // --- CONEXA Palette ---
        sage: {
          50:  '#f4f7f4',
          100: '#e4ece3',
          200: '#c8d9c6',
          300: '#a0bc9d',
          400: '#729970',
          500: '#527a50',   // Muted Sage Green (primary)
          600: '#3f6040',
          700: '#344d35',
          800: '#2b3e2c',
          900: '#243325',
        },
        olive: {
          50:  '#f5f5f0',
          100: '#e8e8dc',
          200: '#d0d0b8',
          300: '#b0b08a',
          400: '#8f8f62',
          500: '#6b6b45',
          600: '#545438',
          700: '#3e3e2a',   // Deep Olive Charcoal (sidebar / dark surfaces)
          800: '#2e2e1f',
          900: '#1e1e14',
        },
        cream: {
          50:  '#fdfcf8',
          100: '#faf7f0',   // Warm Off-White / Cream (page background)
          200: '#f3ede0',
          300: '#e8dfc8',
          400: '#d9ccac',
          500: '#c8b88a',
        },
        sand: {
          50:  '#faf8f4',
          100: '#f2ede3',   // Soft Sand / Beige (card backgrounds)
          200: '#e5dac8',
          300: '#d4c4a8',
          400: '#bfa882',
          500: '#a88e62',
        },
        terracotta: {
          50:  '#fdf6f2',
          100: '#fae8de',
          200: '#f4ccb4',
          300: '#eca882',
          400: '#e07d50',   // Warm Terracotta / Tan (accents / CTA)
          500: '#c85e32',
          600: '#a84828',
          700: '#863620',
        },
        moss: {
          50:  '#f2f4ef',
          100: '#dde3d6',
          200: '#bac8ae',
          300: '#8fa67e',
          400: '#678354',
          500: '#4a6340',
          600: '#384d30',
          700: '#283822',   // Dark Moss (headings / strong text)
          800: '#1c2718',
          900: '#111810',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      boxShadow: {
        card:  '0 1px 3px 0 rgba(40,56,34,0.06), 0 1px 2px -1px rgba(40,56,34,0.04)',
        panel: '0 4px 16px 0 rgba(40,56,34,0.08)',
        modal: '0 20px 60px 0 rgba(40,56,34,0.16)',
      },
      borderRadius: {
        xl2: '1rem',
        xl3: '1.5rem',
      },
    },
  },
  plugins: [],
}
