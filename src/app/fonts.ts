import localFont from 'next/font/local';

export const sora = localFont({
  src: '../../public/fonts/Sora-Variable.ttf',
  variable: '--font-sora',
  display: 'swap',
  weight: '100 900',
});

export const inter = localFont({
  src: '../../public/fonts/Inter-Variable.ttf',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});
