import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { sora, inter } from '@/app/fonts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '@/app/globals.css';

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const viewport: Viewport = {
  colorScheme: 'light',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  const isFr = locale === 'fr';

  return {
    title: {
      template: '%s | RUXIUM TECHNOLOGIES',
      default: isFr
        ? 'RUXIUM TECHNOLOGIES | Solutions Numériques & Technologies d’Avenir'
        : 'RUXIUM TECHNOLOGIES | Innovative & Sustainable Digital Solutions',
    },
    description: isFr
      ? 'Entreprise technologique internationale fournissant des solutions numériques innovantes, durables et sur mesure : développement logiciel, IA, cloud, réseaux, cybersécurité et sécurité électronique.'
      : 'International technology company delivering innovative, sustainable, and tailored digital solutions: software development, AI, cloud, networking, cybersecurity, and electronic security.',
    metadataBase: new URL('https://ruxium.com'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: '/fr',
        en: '/en',
        'x-default': '/fr',
      },
    },
    openGraph: {
      title: 'RUXIUM TECHNOLOGIES',
      description: isFr
        ? 'Solutions numériques innovantes, durables et sur mesure.'
        : 'Innovative, sustainable, and tailored digital solutions.',
      siteName: 'RUXIUM TECHNOLOGIES',
      locale: isFr ? 'fr_FR' : 'en_US',
      type: 'website',
    },
  };
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const tNav = await getTranslations({ locale, namespace: 'Navigation' });

  return (
    <html lang={locale} className={`motion-safe:scroll-smooth ${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased selection:bg-brand-blue/20">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            {tNav('skipToContent')}
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
