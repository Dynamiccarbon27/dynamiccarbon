/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F172A',
          slate: '#1E293B',
          blue: '#0284C7',
          blueHover: '#0369A1',
          cyan: '#00E5FF',
          sky: '#38BDF8',
          lightBg: '#F8FAFC',
          cardWhite: '#FFFFFF',
          borderLight: '#E2E8F0',
          mutedText: '#64748B'
        }
      }
    },
  },
  plugins: [],
}
