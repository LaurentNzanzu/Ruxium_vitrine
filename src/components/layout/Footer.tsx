import * as React from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { BrandLogo } from '@/components/brand/BrandLogo';

export function Footer() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Navigation');
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-brand-navy/20 bg-brand-navy text-white py-16 scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-12">
          {/* Brand Column (Demonstrating Dark-surface variant) */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-block" aria-label={tNav('homeAriaLabel')}>
              <BrandLogo variant="dark-surface" size="md" />
            </Link>
            <p className="max-w-md text-sm text-white/70 leading-relaxed font-normal">
              {t('tagline')}
            </p>
            <div className="pt-2 text-sm text-white/80">
              <p className="font-semibold text-white">{t('directContact')}</p>
              <a href="mailto:contact@ruxium.com" className="text-brand-blue-on-dark hover:text-white transition-colors underline-offset-4 hover:underline">
                contact@ruxium.com
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="mb-4 font-heading text-xs font-semibold uppercase tracking-wider text-white">
              {t('navigation')}
            </h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {tNav('about')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  {tNav('services')}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white transition-colors">
                  {tNav('solutions')}
                </Link>
              </li>
              <li className="flex items-center gap-2 text-white/70 select-none">
                <span>{tNav('projects')}</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.6875rem] font-semibold leading-none text-white/80">
                  {tNav('soonBadge')}
                </span>
              </li>
            </ul>
          </div>

          {/* Contact & Governance */}
          <div>
            <h2 className="mb-4 font-heading text-xs font-semibold uppercase tracking-wider text-white">
              {tNav('contact')}
            </h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href="mailto:contact@ruxium.com" className="hover:text-white transition-colors">
                  {tNav('contactCta')} (contact@ruxium.com)
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/70 select-none">
                <span>{t('privacy')}</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.6875rem] font-semibold leading-none text-white/80">
                  {tNav('soonBadge')}
                </span>
              </li>
              <li className="flex items-center gap-2 text-white/70 select-none">
                <span>{t('legal')}</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.6875rem] font-semibold leading-none text-white/80">
                  {tNav('soonBadge')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/70 gap-4">
          <p>
            &copy; {currentYear} RUXIUM TECHNOLOGIES. {t('allRightsReserved')}
          </p>
          <p className="text-white/65">
            {t('paletteNote')}
          </p>
        </div>
      </div>
    </footer>
  );
}
