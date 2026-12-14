'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { SolutionsArchitectureVisual } from '@/components/visuals/SolutionsArchitectureVisual';
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Layers,
  ShoppingBag,
  Cpu,
  Cloud,
  ShieldCheck,
  Sparkles,
  GitFork,
  Gauge,
  Lock,
  Lightbulb,
  Compass,
  Blocks,
  Rocket,
  LifeBuoy,
  Award,
  Target,
  Leaf,
  Network,
} from 'lucide-react';

interface SolutionConfig {
  id: string;
  anchor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CORE_SOLUTIONS: SolutionConfig[] = [
  { id: 'digitalEnterprise', anchor: 'digital-enterprise', icon: Building2 },
  { id: 'erpCrm', anchor: 'erp-crm', icon: Layers },
  { id: 'digitalCommerce', anchor: 'digital-commerce', icon: ShoppingBag },
  { id: 'aiAutomation', anchor: 'ai-automation', icon: Cpu },
  { id: 'cloudNetwork', anchor: 'cloud-network', icon: Cloud },
  { id: 'unifiedSecurity', anchor: 'unified-security', icon: ShieldCheck },
];

const BESPOKE_SOLUTION: SolutionConfig = {
  id: 'bespoke',
  anchor: 'bespoke',
  icon: Sparkles,
};

const ALL_SOLUTION_PILLARS = [...CORE_SOLUTIONS, BESPOKE_SOLUTION];

const CHALLENGE_CARDS = [
  { key: 'fragmentation', anchor: '#erp-crm', icon: GitFork },
  { key: 'velocity', anchor: '#digital-enterprise', icon: Gauge },
  { key: 'resilience', anchor: '#cloud-network', icon: Lock },
  { key: 'differentiation', anchor: '#ai-automation', icon: Lightbulb },
] as const;

const APPROACH_STEPS = [
  { num: '01', key: 'step1', icon: Compass },
  { num: '02', key: 'step2', icon: Blocks },
  { num: '03', key: 'step3', icon: Rocket },
  { num: '04', key: 'step4', icon: LifeBuoy },
] as const;

const WHY_REASONS = [
  { key: 'reason1', icon: Network },
  { key: 'reason2', icon: Award },
  { key: 'reason3', icon: Target },
  { key: 'reason4', icon: Leaf },
] as const;

function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SolutionsView() {
  const t = useTranslations('Solutions');
  const prefersReducedMotion = useReducedMotion();

  const renderPillarDetails = (pillarKey: string) => {
    const deliverables = t.raw(`catalog.pillars.${pillarKey}.deliverables`) as string[];
    const benefits = t.raw(`catalog.pillars.${pillarKey}.benefits`) as string[];

    return { deliverables, benefits };
  };

  const bespokeDetails = renderPillarDetails(BESPOKE_SOLUTION.id);
  const BespokeIcon = BESPOKE_SOLUTION.icon;

  return (
    <div className="space-y-24 sm:space-y-32 py-12 md:py-20 overflow-hidden">
      {/* ── 1. HERO SECTION ─────────────────────────────────────────────────── */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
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

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className={buttonVariants({ size: 'lg', variant: 'primary', className: 'gap-2' })}
              >
                {t('hero.ctaPrimary')}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:contact@ruxium.com"
                className={buttonVariants({ size: 'lg', variant: 'secondary' })}
              >
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.9, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <SolutionsArchitectureVisual />
          </motion.div>
        </div>
      </section>

      {/* ── 2. COMPRENDRE LES BESOINS ET ENJEUX DES ENTREPRISES ──────────────── */}
      <section id="challenges" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <RevealBlock className="rounded-3xl border border-brand-border bg-white p-8 sm:p-12 lg:p-16 shadow-sm space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
                {t('challenges.badge')}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
                {t('challenges.title')}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-2 text-sm sm:text-base text-brand-muted leading-relaxed">
              <p className="font-medium text-brand-navy/90">{t('challenges.lead')}</p>
              <p>{t('challenges.subtitle')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-brand-border/60">
            {CHALLENGE_CARDS.map(({ key, anchor, icon: ChallengeIcon }) => (
              <a
                key={key}
                href={anchor}
                className="group flex flex-col justify-between rounded-2xl border border-brand-border/80 bg-brand-surface-subtle/60 p-6 transition-all duration-200 hover:border-brand-blue/40 hover:bg-white hover:shadow-sm"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                    <ChallengeIcon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                    {t(`challenges.items.${key}.title`)}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-normal">
                    {t(`challenges.items.${key}.desc`)}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                  {t(`challenges.items.${key}.targetLabel`)}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* ── 3–9. CATALOGUE DES 7 PÔLES DE SOLUTIONS ─────────────────────────── */}
      <section id="catalog" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-12">
        <RevealBlock className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('catalog.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('catalog.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('catalog.subtitle')}
          </p>
        </RevealBlock>

        {/* Quick anchor navigation bar */}
        <nav
          aria-label={t('catalog.badge')}
          className="flex flex-wrap items-center justify-center gap-2.5 pb-2"
        >
          {ALL_SOLUTION_PILLARS.map((item) => (
            <a
              key={item.id}
              href={`#${item.anchor}`}
              className="rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-blue hover:text-brand-blue-text shadow-sm"
            >
              {t(`catalog.pillars.${item.id}.navLabel`)}
            </a>
          ))}
        </nav>

        {/* First 6 Solution Cards (2-column balanced layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CORE_SOLUTIONS.map((solution, index) => {
            const Icon = solution.icon;
            const { deliverables, benefits } = renderPillarDetails(solution.id);

            return (
              <RevealBlock key={solution.id} delay={(index % 2) * 0.06}>
                <article
                  id={solution.anchor}
                  className="group h-full flex flex-col justify-between rounded-3xl border border-brand-border bg-white p-8 sm:p-10 transition-all duration-300 hover:border-brand-blue/40 hover:shadow-md scroll-mt-28"
                >
                  <div className="space-y-6">
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex items-center rounded-full border border-brand-blue/20 bg-brand-blue/5 px-3 py-1 text-xs font-semibold text-brand-blue-text">
                        {t(`catalog.pillars.${solution.id}.badge`)}
                      </span>
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Title & summary */}
                    <div className="space-y-2.5">
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors leading-snug">
                        {t(`catalog.pillars.${solution.id}.title`)}
                      </h3>
                      <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
                        {t(`catalog.pillars.${solution.id}.summary`)}
                      </p>
                    </div>

                    {/* Challenge Addressed Callout */}
                    <div className="rounded-2xl border border-brand-border/70 bg-brand-surface-subtle/70 p-4 space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy">
                        {t('catalog.problemLabel')}
                      </p>
                      <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                        {t(`catalog.pillars.${solution.id}.problem`)}
                      </p>
                    </div>

                    {/* Solution Components */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                        {t('catalog.deliverablesLabel')}
                      </p>
                      <ul className="space-y-2">
                        {deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-muted">
                            <CheckCircle2 className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Outcomes Pills */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                        {t('catalog.benefitsLabel')}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {benefits.map((benefit, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center rounded-lg border border-brand-border bg-brand-surface px-3 py-1 text-xs font-medium text-brand-navy"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-8 pt-5 border-t border-brand-border/60">
                    <a
                      href="mailto:contact@ruxium.com"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors"
                    >
                      {t('catalog.discussCta')}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* 9. Solution 07: Flagship Tailored Solutions Full-Width Architectural Card */}
        <RevealBlock>
          <article
            id={BESPOKE_SOLUTION.anchor}
            className="group rounded-3xl border border-brand-navy/20 bg-gradient-to-br from-white via-brand-surface-subtle/50 to-brand-blue/5 p-8 sm:p-12 lg:p-14 shadow-sm transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md scroll-mt-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                    <BespokeIcon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-brand-navy/15 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                    {t(`catalog.pillars.${BESPOKE_SOLUTION.id}.badge`)}
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-brand-navy leading-snug">
                  {t(`catalog.pillars.${BESPOKE_SOLUTION.id}.title`)}
                </h3>

                <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
                  {t(`catalog.pillars.${BESPOKE_SOLUTION.id}.summary`)}
                </p>

                <div className="rounded-2xl border border-brand-border/80 bg-white p-4 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy">
                    {t('catalog.problemLabel')}
                  </p>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {t(`catalog.pillars.${BESPOKE_SOLUTION.id}.problem`)}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    {t('catalog.deliverablesLabel')}
                  </p>
                  <ul className="space-y-2.5">
                    {bespokeDetails.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-brand-muted">
                        <CheckCircle2 className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    {t('catalog.benefitsLabel')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {bespokeDetails.benefits.map((benefit, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-lg border border-brand-border bg-white px-3 py-1 text-xs font-medium text-brand-navy"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/60">
                  <a
                    href="mailto:contact@ruxium.com"
                    className={buttonVariants({ size: 'md', variant: 'primary', className: 'gap-2' })}
                  >
                    {t('catalog.discussCta')}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </RevealBlock>
      </section>

      {/* ── 10. NOTRE APPROCHE DE CONCEPTION ET DE DÉPLOIEMENT ────────────────── */}
      <section id="approach" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <RevealBlock className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-text">
            {t('approach.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-brand-navy leading-tight">
            {t('approach.title')}
          </h2>
          <p className="text-base text-brand-muted leading-relaxed font-normal">
            {t('approach.subtitle')}
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPROACH_STEPS.map(({ num, key, icon: StepIcon }, idx) => (
            <RevealBlock key={key} delay={idx * 0.05}>
              <div className="group h-full rounded-2xl border border-brand-border bg-white p-7 transition-all duration-200 hover:border-brand-blue/40 hover:shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-brand-blue/25 group-hover:text-brand-blue transition-colors">
                    {num}
                  </span>
                </div>

                <h3 className="font-heading text-base font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                  {t(`approach.steps.${key}.title`)}
                </h3>

                <p className="text-sm text-brand-muted leading-relaxed font-normal">
                  {t(`approach.steps.${key}.desc`)}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* ── 11. POURQUOI CHOISIR RUXIUM TECHNOLOGIES ──────────────────────────── */}
      <section id="why-ruxium" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <RevealBlock className="rounded-3xl border border-brand-blue/15 bg-gradient-to-br from-brand-surface-subtle via-white to-brand-blue/5 p-8 sm:p-12 lg:p-16 shadow-sm space-y-12">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_REASONS.map(({ key, icon: ReasonIcon }) => (
              <div
                key={key}
                className="group rounded-2xl border border-brand-border bg-white p-7 sm:p-8 transition-all duration-300 hover:border-brand-blue/40 hover:shadow-md flex items-start gap-5"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                  <ReasonIcon className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-base sm:text-lg font-semibold text-brand-navy group-hover:text-brand-blue-text transition-colors">
                    {t(`whyRuxium.reasons.${key}.title`)}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed font-normal">
                    {t(`whyRuxium.reasons.${key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* ── 12. CTA FINAL POUR DEMANDER UNE CONSULTATION ──────────────────────── */}
      <section id="consultation" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <RevealBlock className="rounded-3xl bg-brand-navy text-white p-8 sm:p-14 lg:p-20 text-center relative overflow-hidden shadow-xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border border-brand-blue/10 pointer-events-none" />

          <div className="relative max-w-3xl mx-auto space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-blue-on-dark">
              {t('cta.badge')}
            </span>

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
                href="/services"
                className={buttonVariants({
                  size: 'lg',
                  className: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 font-semibold',
                })}
              >
                {t('cta.ctaSecondary')}
              </Link>
            </div>
          </div>
        </RevealBlock>
      </section>
    </div>
  );
}
