/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#ffffff',      // Light background base
          section: '#f8f9fa',   // Light section backgrounds
          accent: '#415a77',    // Accent and primary interactive elements
          subtitle: '#5a7a9a',  // Subtitles and secondary text (darker for visibility)
          light: '#0d1b2a',     // Main headings, icons (dark blue for visibility)
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(to bottom, #ffffff, #f8f9fa)',
        'gradient-section': 'linear-gradient(to bottom, #f8f9fa, #ffffff)',
      },
      boxShadow: {
        'premium': '0 10px 40px rgba(13, 27, 42, 0.1)',
        'premium-lg': '0 20px 60px rgba(13, 27, 42, 0.15)',
        'glow': '0 0 20px rgba(65, 90, 119, 0.2)',
      },
      animation: {
        'floatSlow': 'floatSlow 18s ease-in-out infinite',
        'floatReverse': 'floatReverse 22s ease-in-out infinite',
        'floatDiagonal': 'floatDiagonal 25s ease-in-out infinite',
        'floatPulse': 'floatPulse 20s ease-in-out infinite',
        'floatImage': 'floatImage 8s ease-in-out infinite',
        'pulseOrb': 'pulse 8s ease-in-out infinite',
        'drift': 'drift 30s linear infinite',
        'floatUpDown': 'floatUpDown 12s ease-in-out infinite',
        'nameGlow': 'nameGlow 4s ease-in-out infinite',
        'nameFloat': 'nameFloat 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.3' },
          '25%': { transform: 'translate(30px, -50px) scale(1.1)', opacity: '0.4' },
          '50%': { transform: 'translate(-20px, -80px) scale(0.9)', opacity: '0.35' },
          '75%': { transform: 'translate(40px, -30px) scale(1.05)', opacity: '0.4' },
        },
        floatImage: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(25px, -35px) scale(1.03)' },
          '50%': { transform: 'translate(-20px, -50px) scale(0.97)' },
          '75%': { transform: 'translate(30px, -25px) scale(1.02)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.2' },
          '25%': { transform: 'translate(-40px, 50px) scale(1.15)', opacity: '0.3' },
          '50%': { transform: 'translate(30px, 90px) scale(0.85)', opacity: '0.25' },
          '75%': { transform: 'translate(-50px, 40px) scale(1.1)', opacity: '0.3' },
        },
        floatDiagonal: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: '0.25' },
          '33%': { transform: 'translate(60px, -60px) scale(1.2) rotate(120deg)', opacity: '0.35' },
          '66%': { transform: 'translate(-40px, 40px) scale(0.8) rotate(240deg)', opacity: '0.3' },
        },
        floatPulse: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.02)' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.2' },
          '50%': { transform: 'scale(1.3)', opacity: '0.4' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(50px, 30px) rotate(90deg)' },
          '50%': { transform: 'translate(-30px, 60px) rotate(180deg)' },
          '75%': { transform: 'translate(40px, -20px) rotate(270deg)' },
          '100%': { transform: 'translate(0, 0) rotate(360deg)' },
        },
        floatUpDown: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.3' },
          '50%': { transform: 'translateY(-100px)', opacity: '0.5' },
        },
        nameGlow: {
          '0%, 100%': {
            textShadow: '0 0 10px rgba(13, 27, 42, 0.2), 0 0 20px rgba(65, 90, 119, 0.15), 0 0 30px rgba(65, 90, 119, 0.1)',
            transform: 'translateY(0px)',
          },
          '50%': {
            textShadow: '0 0 20px rgba(13, 27, 42, 0.3), 0 0 40px rgba(65, 90, 119, 0.25), 0 0 60px rgba(65, 90, 119, 0.15)',
            transform: 'translateY(-2px)',
          },
        },
        nameFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-3px)' },
        },
      },
    },
  },
  plugins: [],
}

