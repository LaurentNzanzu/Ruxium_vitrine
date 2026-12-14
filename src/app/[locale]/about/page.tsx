import * as React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { TechNetworkVisual } from '@/components/visuals/TechNetworkVisual';
import {
  Target,
  Compass,
  Sparkles,
  Award,
  Scale,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  ArrowRight,
  Code2,
  Server,
  Cpu,
  Layers,
  Globe2,
  Zap,
} from 'lucide-react';

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  return {
    title: isFr
      ? 'À Propos | RUXIUM TECHNOLOGIES - Ingénierie, Vision & Valeurs'
      : 'About Us | RUXIUM TECHNOLOGIES - Engineering, Vision & Values',
    description: isFr
      ? 'Découvrez l’identité, la mission, la vision internationale, les valeurs et les engagements en technologie responsable (Green IT) de RUXIUM TECHNOLOGIES.'
      : 'Discover the identity, mission, global vision, core values, and sustainable technology commitments (Green IT) of RUXIUM TECHNOLOGIES.',
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        fr: '/fr/about',
        en: '/en/about',
        'x-default': '/fr/about',
      },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations('About');

  const valueIcons = [
    { key: 'innovation', icon: Sparkles },
    { key: 'excellence', icon: Award },
    { key: 'integrity', icon: Scale },
    { key: 'commitment', icon: CheckCircle2 },
    { key: 'sustainability', icon: Leaf },
    { key: 'trust', icon: ShieldCheck },
  ] as const;

  const approachSteps = [
    { num: '01', key: 'step1', icon: Target },
    { num: '02', key: 'step2', icon: Layers },
    { num: '03', key: 'step3', icon: ShieldCheck },
    { num: '04', key: 'step4', icon: Globe2 },
    { num: '05', key: 'step5', icon: Zap },
  ] as const;

  return (
    <div className="space-y-24 sm:space-y-32 py-12 md:py-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-muted shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-blue" />
              {t('hero.badge')}
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-brand-navy leading-[1.12]">
              {t('hero.title')}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-brand-muted leading-relaxed font-normal">
              {t('hero.subtitle')}
            </p>

            <div className="pt-2">
              <Link
                href="/services"
                className={buttonVariants({ size: 'lg', variant: 'primary', className: 'gap-2' })}
              >
                {t('hero.cta')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <TechNetworkVisual />
          </div>
        </div>
      </section>

      {/* 2. QUI SOMMES-NOUS ? */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-border bg-white p-8 sm:p-12 lg:p-16 shadow-sm space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
              {t('whoWeAre.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
              {t('whoWeAre.title')}
            </h2>
          </div>

          <p className="text-lg sm:text-xl font-medium text-brand-navy/90 leading-relaxed max-w-4xl">
            {t('whoWeAre.lead')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base text-brand-muted leading-relaxed font-normal pt-2 border-t border-brand-border/60">
            <p>{t('whoWeAre.paragraph1')}</p>
            <p>{t('whoWeAre.paragraph2')}</p>
          </div>

          {/* Pillars highlight badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            <div className="rounded-xl border border-brand-border/70 bg-brand-surface-subtle p-4 text-center">
              <p className="font-heading text-sm font-semibold text-brand-navy">
                {t('whoWeAre.badges.multidisciplinary.title')}
              </p>
              <p className="text-xs text-brand-muted mt-1">
                {t('whoWeAre.badges.multidisciplinary.desc')}
              </p>
            </div>
            <div className="rounded-xl border border-brand-border/70 bg-brand-surface-subtle p-4 text-center">
              <p className="font-heading text-sm font-semibold text-brand-navy">
                {t('whoWeAre.badges.standards.title')}
              </p>
              <p className="text-xs text-brand-muted mt-1">
                {t('whoWeAre.badges.standards.desc')}
              </p>
            </div>
            <div className="rounded-xl border border-brand-border/70 bg-brand-surface-subtle p-4 text-center">
              <p className="font-heading text-sm font-semibold text-brand-navy">
                {t('whoWeAre.badges.tailored.title')}
              </p>
              <p className="text-xs text-brand-muted mt-1">
                {t('whoWeAre.badges.tailored.desc')}
              </p>
            </div>
            <div className="rounded-xl border border-brand-border/70 bg-brand-surface-subtle p-4 text-center">
              <p className="font-heading text-sm font-semibold text-brand-navy">
                {t('whoWeAre.badges.sustainability.title')}
              </p>
              <p className="text-xs text-brand-muted mt-1">
                {t('whoWeAre.badges.sustainability.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. MISSION & VISION (DUAL ARCHITECTURAL CARDS) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">{t('missionVisionTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Mission Card */}
          <div className="group relative rounded-3xl border border-brand-border bg-white p-8 sm:p-12 transition-all duration-300 hover:border-brand-blue/50 hover:shadow-lg flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                <Target className="h-6 w-6" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
                  {t('mission.badge')}
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-brand-navy mt-2 leading-snug">
                  {t('mission.statement')}
                </h3>
              </div>
            </div>

            <div className="pt-8 border-t border-brand-border/60 mt-8">
              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t('mission.subtext')}
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative rounded-3xl border border-brand-navy/20 bg-brand-navy text-white p-8 sm:p-12 transition-all duration-300 hover:shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <Compass className="h-6 w-6" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-on-dark">
                  {t('vision.badge')}
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white mt-2 leading-snug">
                  {t('vision.statement')}
                </h3>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 mt-8">
              <p className="text-sm text-white/70 leading-relaxed font-normal">
                {t('vision.subtext')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NOS VALEURS (6 VALEURS FONDATRICES) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('values.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('values.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('values.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {valueIcons.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="group rounded-2xl border border-brand-border bg-white p-8 transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md space-y-4"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="font-heading text-lg font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                {t(`values.items.${key}.title`)}
              </h3>

              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t(`values.items.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NOTRE APPROCHE (5 ENGAGEMENTS MÉTHODOLOGIQUES) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('approach.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('approach.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('approach.subtitle')}
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {approachSteps.map(({ num, key, icon: StepIcon }) => (
            <div
              key={key}
              className="group flex flex-col sm:flex-row sm:items-center gap-6 rounded-2xl border border-brand-border bg-white p-6 sm:p-8 transition-all duration-200 hover:border-brand-blue/40 hover:shadow-sm"
            >
              <div className="flex items-center gap-4 sm:w-48 shrink-0">
                <span className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-blue/30 group-hover:text-brand-blue transition-colors">
                  {num}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                  <StepIcon className="h-5 w-5" />
                </div>
              </div>

              <div className="flex-1 space-y-1">
                <h3 className="font-heading text-base sm:text-lg font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                  {t(`approach.steps.${key}.title`)}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed font-normal">
                  {t(`approach.steps.${key}.desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TECHNOLOGIE RESPONSABLE & GREEN IT */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-blue/20 bg-gradient-to-br from-brand-surface-subtle via-white to-brand-blue/5 p-8 sm:p-12 lg:p-16 shadow-sm space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
              <Leaf className="h-4 w-4" />
              {t('responsibleTech.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
              {t('responsibleTech.title')}
            </h2>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-normal">
              {t('responsibleTech.lead')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-brand-border bg-white p-7 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-semibold text-brand-navy">
                {t('responsibleTech.pillars.software.title')}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t('responsibleTech.pillars.software.desc')}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <Server className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-semibold text-brand-navy">
                {t('responsibleTech.pillars.cloud.title')}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t('responsibleTech.pillars.cloud.desc')}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-white p-7 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-semibold text-brand-navy">
                {t('responsibleTech.pillars.lifecycle.title')}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t('responsibleTech.pillars.lifecycle.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION FINALE (CALL TO ACTION) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-14 lg:p-20 text-center relative overflow-hidden shadow-xl">
          {/* Subtle background tech line accent */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border border-brand-blue/10 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t('ctaSection.title')}
            </h2>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal">
              {t('ctaSection.subtitle')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <a
                href="mailto:contact@ruxium.com"
                className={buttonVariants({
                  size: 'lg',
                  className: 'bg-brand-blue-text text-white hover:bg-brand-blue-text/90 font-semibold gap-2 shadow-md',
                })}
              >
                {t('ctaSection.ctaContact')}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/services"
                className={buttonVariants({
                  size: 'lg',
                  className: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 font-semibold',
                })}
              >
                {t('ctaSection.ctaExplore')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
