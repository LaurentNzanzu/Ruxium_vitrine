import * as React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { TechNetworkVisual } from '@/components/visuals/TechNetworkVisual';
import { BUSINESS_ACTIVITIES } from '@/data/activities';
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
  CheckCircle2,
  ArrowRight,
  Target,
  PenTool,
  GitMerge,
  FlaskConical,
  Rocket,
  LifeBuoy,
  Users,
  SlidersHorizontal,
  Star,
  Handshake,
  Leaf,
  Globe2,
} from 'lucide-react';

interface ServicesPageProps {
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

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  return {
    title: isFr
      ? 'Services | RUXIUM TECHNOLOGIES - 11 Pôles d\'Expertise Technologique'
      : 'Services | RUXIUM TECHNOLOGIES - 11 Areas of Technological Expertise',
    description: isFr
      ? 'Découvrez les 11 expertises technologiques de RUXIUM TECHNOLOGIES : développement logiciel, IA, cloud, réseaux, cybersécurité, vidéosurveillance, contrôle d\'accès, ERP/CRM, infogérance et R&D.'
      : 'Explore RUXIUM TECHNOLOGIES\' 11 technology expertise areas: software development, AI, cloud, networking, cybersecurity, CCTV, access control, ERP/CRM, managed services, and R&D.',
    alternates: {
      canonical: `/${locale}/services`,
      languages: {
        fr: '/fr/services',
        en: '/en/services',
        'x-default': '/fr/services',
      },
    },
  };
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'fr' | 'en')) {
    notFound();
  }

  setRequestLocale(locale);

  return <ServicesContent locale={locale as 'fr' | 'en'} />;
}

// ─── Family definitions ─────────────────────────────────────────────────────

const FAMILY_A_IDS = ['app-dev', 'ecommerce'];
const FAMILY_B_IDS = ['ai-automation', 'cloud-infra', 'networking'];
const FAMILY_C_IDS = ['erp-crm', 'cybersecurity', 'maintenance-support', 'cctv', 'access-control'];
const FAMILY_D_IDS = ['rd-innovation'];

function getActivitiesByIds(ids: string[]) {
  return ids.map((id) => BUSINESS_ACTIVITIES.find((a) => a.id === id)).filter(Boolean) as typeof BUSINESS_ACTIVITIES;
}

// ─── Family colors (subtle accent, not garish) ───────────────────────────────

const FAMILY_COLORS = {
  A: { badge: 'bg-brand-blue/10 text-brand-blue-text border-brand-blue/20', bar: 'bg-brand-blue' },
  B: { badge: 'bg-brand-navy/10 text-brand-navy border-brand-navy/20', bar: 'bg-brand-navy' },
  C: { badge: 'bg-brand-titanium/10 text-brand-muted border-brand-titanium/20', bar: 'bg-brand-titanium' },
  D: { badge: 'bg-brand-blue/5 text-brand-navy border-brand-blue/15', bar: 'bg-brand-blue' },
};

// ─── Methodology step icons ──────────────────────────────────────────────────

const METHODOLOGY_STEPS = [
  { num: '01', key: 'step1', icon: Target },
  { num: '02', key: 'step2', icon: PenTool },
  { num: '03', key: 'step3', icon: GitMerge },
  { num: '04', key: 'step4', icon: FlaskConical },
  { num: '05', key: 'step5', icon: Rocket },
  { num: '06', key: 'step6', icon: LifeBuoy },
] as const;

// ─── Why RUXIUM reason icons ─────────────────────────────────────────────────

const WHY_REASONS = [
  { key: 'reason1', icon: Users },
  { key: 'reason2', icon: SlidersHorizontal },
  { key: 'reason3', icon: Star },
  { key: 'reason4', icon: Handshake },
  { key: 'reason5', icon: Leaf },
  { key: 'reason6', icon: Globe2 },
] as const;

// ─── Service Card ────────────────────────────────────────────────────────────

function ServiceCard({
  activity,
  locale,
  ctaLabel,
}: {
  activity: (typeof BUSINESS_ACTIVITIES)[0];
  locale: 'fr' | 'en';
  ctaLabel: string;
}) {
  const Icon = iconMap[activity.iconName] || Sparkles;
  const features = (activity.keyFeatures?.[locale] || activity.keyFeatures?.fr || []);

  return (
    <div
      id={activity.id}
      className="group flex flex-col rounded-2xl border border-brand-border bg-white p-7 transition-all duration-300 hover:border-brand-blue/40 hover:shadow-md scroll-mt-28"
    >
      {/* Icon */}
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors group-hover:bg-brand-blue/10 group-hover:text-brand-blue mb-5">
        <Icon className="h-6 w-6" />
      </div>

      {/* Title */}
      <h4 className="font-heading text-lg font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors leading-snug mb-3">
        {activity.title[locale]}
      </h4>

      {/* Full description */}
      <p className="text-sm text-brand-muted leading-relaxed font-normal mb-5 flex-1">
        {activity.fullDescription[locale]}
      </p>

      {/* Key features */}
      <ul className="space-y-2 mb-6">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs text-brand-muted">
            <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-auto pt-4 border-t border-brand-border/60">
        <a href="mailto:contact@ruxium.com">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </div>
  );
}

// ─── Family Section ──────────────────────────────────────────────────────────

function FamilySection({
  familyKey,
  titleKey,
  subtitleKey,
  activityIds,
  locale,
  ctaLabel,
  t,
}: {
  familyKey: keyof typeof FAMILY_COLORS;
  titleKey: string;
  subtitleKey: string;
  activityIds: string[];
  locale: 'fr' | 'en';
  ctaLabel: string;
  t: ReturnType<typeof useTranslations<'Services'>>;
}) {
  const activities = getActivitiesByIds(activityIds);
  const color = FAMILY_COLORS[familyKey];

  return (
    <div className="space-y-8">
      {/* Family header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${color.badge}`}>
          <span className={`h-2 w-2 rounded-full ${color.bar}`} />
          {familyKey}
        </div>
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-semibold text-brand-navy leading-tight">
            {t(titleKey as Parameters<typeof t>[0])}
          </h3>
          <p className="text-sm text-brand-muted mt-1 font-normal">
            {t(subtitleKey as Parameters<typeof t>[0])}
          </p>
        </div>
      </div>

      {/* Activity cards grid */}
      <div className={`grid grid-cols-1 gap-6 ${
        activities.length === 1
          ? 'sm:grid-cols-1 max-w-xl'
          : activities.length === 2
          ? 'sm:grid-cols-2'
          : activities.length === 3
          ? 'sm:grid-cols-2 lg:grid-cols-3'
          : 'sm:grid-cols-2 lg:grid-cols-3'
      }`}>
        {activities.map((activity) => (
          <ServiceCard key={activity.id} activity={activity} locale={locale} ctaLabel={ctaLabel} />
        ))}
      </div>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────

function ServicesContent({ locale }: { locale: 'fr' | 'en' }) {
  const t = useTranslations('Services');

  return (
    <div className="space-y-24 sm:space-y-32 py-12 md:py-20 overflow-hidden">

      {/* ── 1. HERO SECTION ─────────────────────────────────────────────────── */}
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
              <a
                href="#expertise"
                className={buttonVariants({ size: 'lg', variant: 'primary', className: 'gap-2' })}
              >
                {t('hero.cta')}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <TechNetworkVisual />
          </div>
        </div>
      </section>

      {/* ── 2. GENERAL INTRO ────────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-border bg-white p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="max-w-3xl space-y-4 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
              {t('intro.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
              {t('intro.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base text-brand-muted leading-relaxed font-normal pt-2 border-t border-brand-border/60">
            <p>{t('intro.paragraph1')}</p>
            <p>{t('intro.paragraph2')}</p>
          </div>
        </div>
      </section>

      {/* ── 3. 11 EXPERTISES IN 4 FAMILIES ─────────────────────────────────── */}
      <section id="expertise" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('expertise.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('expertise.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('expertise.subtitle')}
          </p>
        </div>

        {/* 4 Families */}
        <div className="space-y-20">
          <FamilySection
            familyKey="A"
            titleKey="expertise.familyA.title"
            subtitleKey="expertise.familyA.subtitle"
            activityIds={FAMILY_A_IDS}
            locale={locale}
            ctaLabel={t('expertise.cta')}
            t={t}
          />
          <div className="border-t border-brand-border/40" />
          <FamilySection
            familyKey="B"
            titleKey="expertise.familyB.title"
            subtitleKey="expertise.familyB.subtitle"
            activityIds={FAMILY_B_IDS}
            locale={locale}
            ctaLabel={t('expertise.cta')}
            t={t}
          />
          <div className="border-t border-brand-border/40" />
          <FamilySection
            familyKey="C"
            titleKey="expertise.familyC.title"
            subtitleKey="expertise.familyC.subtitle"
            activityIds={FAMILY_C_IDS}
            locale={locale}
            ctaLabel={t('expertise.cta')}
            t={t}
          />
          <div className="border-t border-brand-border/40" />
          <FamilySection
            familyKey="D"
            titleKey="expertise.familyD.title"
            subtitleKey="expertise.familyD.subtitle"
            activityIds={FAMILY_D_IDS}
            locale={locale}
            ctaLabel={t('expertise.cta')}
            t={t}
          />
        </div>
      </section>

      {/* ── 4. METHODOLOGY (6 STEPS) ────────────────────────────────────────── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('methodology.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('methodology.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('methodology.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {METHODOLOGY_STEPS.map(({ num, key, icon: StepIcon }) => (
            <div
              key={key}
              className="group rounded-2xl border border-brand-border bg-white p-7 transition-all duration-200 hover:border-brand-blue/40 hover:shadow-sm space-y-4"
            >
              <div className="flex items-center gap-4">
                <span className="font-heading text-3xl font-extrabold text-brand-blue/25 group-hover:text-brand-blue transition-colors">
                  {num}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                  <StepIcon className="h-5 w-5" />
                </div>
              </div>
              <h3 className="font-heading text-base font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                {t(`methodology.steps.${key}.title` as Parameters<typeof t>[0])}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed font-normal">
                {t(`methodology.steps.${key}.desc` as Parameters<typeof t>[0])}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. WHY RUXIUM (6 REASONS) ───────────────────────────────────────── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-blue/15 bg-gradient-to-br from-brand-surface-subtle via-white to-brand-blue/5 p-8 sm:p-12 lg:p-16 shadow-sm space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
              {t('whyRuxium.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
              {t('whyRuxium.title')}
            </h2>
            <p className="text-base text-brand-muted leading-relaxed font-normal">
              {t('whyRuxium.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_REASONS.map(({ key, icon: ReasonIcon }) => (
              <div
                key={key}
                className="group rounded-2xl border border-brand-border bg-white p-7 transition-all duration-300 hover:border-brand-blue/40 hover:shadow-md space-y-4"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                  <ReasonIcon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-base font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                  {t(`whyRuxium.reasons.${key}.title` as Parameters<typeof t>[0])}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed font-normal">
                  {t(`whyRuxium.reasons.${key}.desc` as Parameters<typeof t>[0])}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-14 lg:p-20 text-center relative overflow-hidden shadow-xl">
          {/* Subtle decorative circles */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border border-brand-blue/10 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto space-y-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t('cta.title')}
            </h2>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal">
              {t('cta.subtitle')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <a
                href="mailto:contact@ruxium.com"
                className={buttonVariants({
                  size: 'lg',
                  className: 'bg-brand-blue-text text-white hover:bg-brand-blue-text/90 font-semibold gap-2 shadow-md',
                })}
              >
                {t('cta.ctaPrimary')}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                className={buttonVariants({
                  size: 'lg',
                  className: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 font-semibold',
                })}
              >
                {t('cta.ctaSecondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
