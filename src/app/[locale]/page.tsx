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
  MessageSquare,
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

  return (
    <div className="space-y-16 md:space-y-20 pt-14 pb-16 md:pt-20 md:pb-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-muted shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-blue" />
            {tHero('badge')}
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-brand-navy leading-[1.12]">
            {tHero('title')}
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-brand-muted leading-relaxed font-normal">
            {tHero('subtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/services"
              className={buttonVariants({ size: 'lg', variant: 'primary', className: 'gap-2' })}
            >
              {tHero('ctaPrimary')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

      {/* 11 Business Activities + 12th Custom CTA Grid */}
      <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8 scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-10 sm:mb-12">
          <span className="text-xs font-semibold tracking-wider uppercase text-brand-blue-text">
            {tActivities('sectionBadge')}
          </span>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl text-brand-navy leading-tight">
            {tActivities('sectionTitle')}
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
            {tActivities('sectionSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {BUSINESS_ACTIVITIES.map((activity) => {
            const Icon = iconMap[activity.iconName] || Sparkles;

            return (
              <div
                key={activity.id}
                className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-brand-border bg-white p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md"
              >
                <div className="flex flex-col space-y-3 pb-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy transition-colors group-hover:bg-brand-blue/10 group-hover:text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-base font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors leading-snug sm:min-h-[2.75rem]">
                    {activity.title[locale]}
                  </h3>

                  <p className="text-sm text-brand-muted leading-snug font-normal sm:min-h-[3.75rem]">
                    {activity.shortDescription[locale]}
                  </p>

                  <div className="pt-1">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-brand-muted mb-1.5">
                      {tActivities('keyCapabilities')}
                    </p>
                    <ul className="space-y-1">
                      {(activity.keyFeatures?.[locale] || activity.keyFeatures?.fr || []).slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs leading-snug text-brand-muted">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto pt-3.5 border-t border-brand-border/60">
                  <Link
                    href={`/services#${activity.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors"
                  >
                    {tActivities('viewDetails')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* 12th Card: Custom Project CTA to complete the 3x4 / 2x6 grid */}
          <div className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-brand-navy bg-brand-navy text-white p-4 sm:p-5 lg:p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div className="flex flex-col space-y-3 pb-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-blue-on-dark">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>

              <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-brand-blue-on-dark">
                {tActivities('customCta.badge')}
              </span>

              <h3 className="font-heading text-base font-semibold text-white leading-snug sm:min-h-[2.75rem]">
                {tActivities('customCta.title')}
              </h3>

              <p className="text-sm text-white/80 leading-snug font-normal">
                {tActivities('customCta.description')}
              </p>
            </div>

            <div className="mt-auto pt-3.5 border-t border-white/15">
              <a
                href="mailto:contact@ruxium.com"
                className={buttonVariants({
                  size: 'sm',
                  className: 'w-full gap-2 bg-brand-blue-text text-white hover:bg-brand-blue-text/90',
                })}
              >
                {tActivities('customCta.action')}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
