/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2E4D',
          700: '#0B3A5E',
          900: '#071F35',
        },
        teal: {
          DEFAULT: '#0F8B8D',
          600: '#128C8E',
          50: '#E8F4F8',
        },
        surface: {
          light: '#F4F9FC',
          white: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
        },
        star: '#FACC15',
        success: '#10B981',
        danger: '#DC2626',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '0.75rem',
        btn: '0.5rem',
        pill: '9999px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(10,46,77,0.08)',
        cardHover: '0 10px 30px rgba(10,46,77,0.12)',
      },
    },
  },
  plugins: [],
};
