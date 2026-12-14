import type { Config } from 'tailwindcss';

const config: Config = {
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
      borderColor: {
        DEFAULT: 'hsl(var(--border))',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        brand: {
          navy: 'hsl(var(--brand-navy) / <alpha-value>)',             // #032B58
          blue: 'hsl(var(--brand-blue) / <alpha-value>)',             // #0D88D0 (deco, borders, icons, large headings)
          'blue-text': 'hsl(var(--brand-blue-text) / <alpha-value>)', // Accessible text & CTA fill (>= 4.5:1)
          'blue-on-dark': 'hsl(var(--brand-blue-on-dark) / <alpha-value>)', // Accessible accent text on navy (>= 7:1)
          titanium: 'hsl(var(--brand-titanium) / <alpha-value>)',     // #787B7C (deco, borders, icons)
          surface: 'hsl(var(--brand-surface) / <alpha-value>)',       // Pure White / Card Surface
          'surface-subtle': 'hsl(var(--brand-surface-subtle) / <alpha-value>)', // Light Gray Surface
          border: 'hsl(var(--brand-border) / <alpha-value>)',
          muted: 'hsl(var(--brand-muted) / <alpha-value>)',           // Accessible muted body text (>= 5.5:1)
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
