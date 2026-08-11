/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        evans: {
          navy: '#0A1128',
          midnight: '#060C1E',
          deep: '#0F172A',
          blue: '#0284C7',
          sky: '#38BDF8',
          accent: '#EA580C', // Florida Sunset Copper
          gold: '#F59E0B',
          slate: '#1E293B',
          light: '#F8FAFC',
          ivory: '#F1F5F9',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(2, 132, 199, 0.4)',
        'glow-copper': '0 0 25px -5px rgba(234, 88, 12, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
