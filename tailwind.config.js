/** @type {import('tailwindcss').Config} */
export default {
  // "class" strategy lets us toggle dark mode by adding/removing a class
  // on the <html> tag (see ThemeContext.jsx)
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core surface colors (dark theme first, since that's our default)
        base: {
          DEFAULT: '#0B0C10', // page background - near-black, not pure black
          soft: '#111217',    // slightly lighter panels
        },
        surface: {
          DEFAULT: '#14151C', // card backgrounds
          light: '#1B1D26',   // hovered / raised card backgrounds
        },
        ink: {
          DEFAULT: '#E7E7EC', // primary text on dark
          muted: '#9496A1',   // secondary text
          faint: '#5B5D6B',   // tertiary / placeholder text
        },
        // Signature accent duo: indigo-violet (primary) + warm amber (secondary)
        // Chosen deliberately to avoid the generic "acid-green on black" look.
        accent: {
          DEFAULT: '#6D6AFF',
          soft: '#8B89FF',
          dim: '#4A47B8',
        },
        amber: {
          DEFAULT: '#FFB86B',
          soft: '#FFCB93',
        },
        // Light mode counterparts — tuned for stronger contrast/readability
        // than a first pass typically lands on: darker headings, darker
        // body text, and a slightly warm off-white background instead of
        // stark white so cards and borders stay visible.
       light: {
          bg: '#D7DAE2',
          surface: '#ECEEF3',
          ink: '#111827',      // Almost black
          muted: '#374151',    // Dark gray
          border: '#C4CAD5',
      },
      },
      fontFamily: {
        // Display face: geometric, characterful, used for headings only
        display: ['"Space Grotesk"', 'sans-serif'],
        // Body face: neutral, highly readable
        sans: ['"Inter"', 'sans-serif'],
        // Utility face: for labels, tags, timestamps, code
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.97)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        blob: 'blob 12s infinite ease-in-out',
        fadeInUp: 'fadeInUp 0.7s ease-out forwards',
        marquee: 'marquee 25s linear infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
