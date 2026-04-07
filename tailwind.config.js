/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#050508',
        carbon: '#0c0c12',
        graphite: '#13131c',
        slate: '#1a1a28',
        muted: '#2a2a3d',
        border: '#ffffff0f',
        'border-bright': '#ffffff1a',
        electric: '#6c63ff',
        'electric-dim': '#6c63ff33',
        'electric-glow': '#6c63ffaa',
        silver: '#a8a8b3',
        ghost: '#ffffff08',
        frost: '#f0f0ff',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(108,99,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(108,99,255,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(108,99,255,0.6), 0 0 80px rgba(108,99,255,0.2)' },
        },
      },
    },
  },
  plugins: [],
}
