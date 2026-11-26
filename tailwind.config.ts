import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        brand: {
          navy: 'hsl(var(--brand-navy) / <alpha-value>)',             // #032B58
          blue: 'hsl(var(--brand-blue) / <alpha-value>)',             // #0D88D0
          titanium: 'hsl(var(--brand-titanium) / <alpha-value>)',     // #787B7C
          surface: 'hsl(var(--brand-surface) / <alpha-value>)',       // Pure White / Card Surface
          'surface-subtle': 'hsl(var(--brand-surface-subtle) / <alpha-value>)', // Light Gray Surface
          border: 'hsl(var(--brand-border) / <alpha-value>)',
          muted: 'hsl(var(--brand-muted) / <alpha-value>)',
          primary: 'hsl(var(--brand-primary) / <alpha-value>)',
          secondary: 'hsl(var(--brand-secondary) / <alpha-value>)',
          accent: 'hsl(var(--brand-accent) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-sora)', 'system-ui', '-apple-system', 'sans-serif'],
        sora: ['var(--font-sora)', 'system-ui', '-apple-system', 'sans-serif'],
        inter: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
