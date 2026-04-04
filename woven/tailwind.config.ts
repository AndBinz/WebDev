import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:       '#C8E6C9',
        'bg-deep':'#A5D6A7',
        'bg-light':'#E8F5E9',
        forest:   '#2B82C9',
        leaf:     '#4A9DD4',
        sun:      '#F9E03B',
        skyblue:  '#81D4FA',
        blush:    '#F8BBD9',
        ink:      '#0D2A4A',
        'card-bg':'#DCEDC8',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans:  ['Nunito', 'sans-serif'],
      },
      keyframes: {
        wobble: {
          '0%,100%': { transform: 'rotate(-5deg)' },
          '50%':     { transform: 'rotate(8deg)'  },
        },
        ticker: {
          to: { transform: 'translateX(-50%)' },
        },
        floatEmoji: {
          from: { transform: 'rotate(-5deg) scale(1)' },
          to:   { transform: 'rotate(5deg)  scale(1.05)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        cardIn: {
          from: { opacity: '0', transform: 'scale(0.9) translateY(20px)' },
          to:   { opacity: '1', transform: 'scale(1)   translateY(0)'    },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
        popIn: {
          from: { opacity: '0', transform: 'scale(0.8) rotate(-3deg)' },
          to:   { opacity: '1', transform: 'scale(1)   rotate(0deg)'  },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%':     { transform: 'rotate(3deg)'  },
        },
        bounce: {
          '0%,100%': { transform: 'translateY(0)'  },
          '50%':     { transform: 'translateY(4px)' },
        },
        emojiPop: {
          '0%':   { opacity: '1', transform: 'translateY(0)   scale(0)'   },
          '40%':  { opacity: '1', transform: 'translateY(-30px) scale(1.2)' },
          '100%': { opacity: '0', transform: 'translateY(-80px) scale(0.8)' },
        },
      },
      animation: {
        wobble:      'wobble 3s ease-in-out infinite',
        ticker:      'ticker 20s linear infinite',
        floatEmoji:  'floatEmoji 6s ease-in-out infinite alternate',
        spinSlow:    'spinSlow 8s linear infinite',
        cardIn:      'cardIn 1s cubic-bezier(.22,1,.36,1) both',
        slideUp:     'slideUp 0.8s cubic-bezier(.22,1,.36,1) both',
        popIn:       'popIn 0.7s cubic-bezier(.34,1.56,.64,1) both',
        wiggle:      'wiggle 2s ease-in-out infinite',
        bounce:      'bounce 1s ease-in-out infinite',
        emojiPop:    'emojiPop 0.8s cubic-bezier(.34,1.56,.64,1) forwards',
      },
    },
  },
  plugins: [],
}

export default config
