/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1E3A8A',    // Deep Tech Blue
          blue: '#2563EB',    // Electric Blue
          light: '#3B82F6',   // Vibrant Blue
          subtle: '#EFF6FF',  // Very light blue background
          accent: '#1D4ED8'
        },
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        risk: {
          high: '#EF4444',    // High Risk Red
          highBg: '#FEF2F2',
          medium: '#F59E0B',  // Medium Risk Amber
          mediumBg: '#FFFBEB',
          low: '#10B981',     // Low Risk Emerald
          lowBg: '#ECFDF5',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(37, 99, 235, 0.12), 0 4px 10px -2px rgba(15, 23, 42, 0.04)',
        'glow-blue': '0 0 35px -5px rgba(37, 99, 235, 0.25)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '36px' },
        }
      }
    },
  },
  plugins: [],
}
