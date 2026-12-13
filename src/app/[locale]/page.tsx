import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { BUSINESS_ACTIVITIES } from '@/data/activities';
import { buttonVariants } from '@/components/ui/Button';
import { Link } from '@/i18n/navigation';
import {
  Code2,
  ShoppingBag,
  Cpu,
  Cloud,
  Network,
  Layers,
  ShieldCheck,
  Camera,
  Fingerprint,
  Wrench,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  ShoppingBag,
  Cpu,
  Cloud,
  Network,
  Layers,
  ShieldCheck,
  Camera,
  Fingerprint,
  Wrench,
  Sparkles,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  return <HomeContent locale={locale as 'fr' | 'en'} />;
}

function HomeContent({ locale }: { locale: 'fr' | 'en' }) {
  const tHero = useTranslations('Hero');
  const tActivities = useTranslations('Activities');
  const tCommon = useTranslations('Common');

  return (
    <main className="space-y-24 py-12 md:py-20">
      {/* Official Identity & Status Badge */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand-blue/20 bg-brand-blue/5 p-4 sm:p-5 text-center shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy">
            {tCommon('phase1Notice')}
          </p>
        </div>
      </section>

      {/* Hero Section Preview */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-titanium shadow-xs">
            <span className="h-2 w-2 rounded-full bg-brand-blue" />
            {tHero('badge')}
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-brand-navy leading-[1.12]">
            {tHero('title')}
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-brand-titanium leading-relaxed font-normal">
            {tHero('subtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/services"
              className={buttonVariants({ size: 'lg', variant: 'primary', className: 'gap-2' })}
            >
              {tHero('ctaPrimary')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:contact@ruxium.com"
              className={buttonVariants({ size: 'lg', variant: 'secondary' })}
            >
              {tHero('ctaSecondary')}
            </a>
          </div>
        </div>
      </section>

      {/* 11 Business Activities Grid (Showcase with Official Brand Palette) */}
      <section id="services" className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-wider uppercase text-brand-blue">
            {tActivities('sectionBadge')}
          </span>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl text-brand-navy leading-tight">
            {tActivities('sectionTitle')}
          </h2>
          <p className="text-sm sm:text-base text-brand-titanium leading-relaxed font-normal">
            {tActivities('sectionSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_ACTIVITIES.map((activity) => {
            const Icon = iconMap[activity.iconName] || Sparkles;

            return (
              <div
                key={activity.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-8 transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors group-hover:bg-brand-blue/10 group-hover:text-brand-blue">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-brand-navy group-hover:text-brand-blue transition-colors leading-snug">
                    {activity.title[locale]}
                  </h3>

                  <p className="text-sm text-brand-titanium leading-relaxed font-normal">
                    {activity.shortDescription[locale]}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-titanium/80 mb-2">
                      {tActivities('keyCapabilities')}
                    </p>
                    <ul className="space-y-1.5">
                      {(activity.keyFeatures?.[locale] || activity.keyFeatures?.fr || []).slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-brand-titanium">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-brand-border/60">
                  <Link
                    href={`/services#${activity.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy group-hover:text-brand-blue transition-colors"
                  >
                    {tActivities('viewDetails')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
