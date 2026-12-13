import * as React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { SolutionsView } from '@/components/solutions/SolutionsView';

interface SolutionsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  return {
    title: isFr
      ? 'Solutions | RUXIUM TECHNOLOGIES - Architectures & Transformation Numérique'
      : 'Solutions | RUXIUM TECHNOLOGIES - Enterprise Architectures & Digital Transformation',
    description: isFr
      ? 'Découvrez les solutions intégrées de RUXIUM TECHNOLOGIES : applications d’entreprise, ERP/CRM, commerce digital, IA et automatisation, Cloud et réseaux, cybersécurité, vidéosurveillance, contrôle d’accès et systèmes sur mesure.'
      : 'Explore RUXIUM TECHNOLOGIES integrated solutions: enterprise digital platforms, ERP/CRM, digital commerce, AI & automation, Cloud & networks, cybersecurity, CCTV, access control, and bespoke engineering.',
    alternates: {
      canonical: `/${locale}/solutions`,
      languages: {
        fr: '/fr/solutions',
        en: '/en/solutions',
        'x-default': '/fr/solutions',
      },
    },
  };
}

export default async function SolutionsPage({ params }: SolutionsPageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'fr' | 'en')) {
    notFound();
  }

  setRequestLocale(locale);

  return <SolutionsView />;
}
