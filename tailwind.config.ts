import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'midnight-blue': '#080F20',
        'deep-navy': '#101B35',
        'magical-blue': '#253E67',
        'antique-gold': '#C7A66A',
        'warm-parchment': '#E8D9BA',
        'silver-mist': '#B8C3D4',
        'soft-black': '#080A10',
        'wax-burgundy': '#6E1E26',
        'on-wax-burgundy': '#E8D9BA',
        surface: '#080F20',
        'on-surface': '#E8D9BA',
        'surface-container-low': '#080A10',
        'surface-container': '#101B35',
        'surface-container-high': '#19274A',
        'on-surface-variant': '#B8C3D4',
        'surface-parchment': '#E8D9BA',
        'on-surface-parchment': '#101B35',
        primary: '#C7A66A',
        'on-primary': '#080A10',
        secondary: '#253E67',
        'on-secondary': '#E8D9BA',
        outline: '#575E72',
        'outline-gold': '#8C7242',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        headline: ['"Cinzel"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"EB Garamond"', 'Georgia', 'serif'],
        label: ['"PT Sans"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'scene-enter': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'parchment-unfold': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
