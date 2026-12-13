'use client';

import * as React from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { buttonVariants } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';

export function Header() {
  const t = useTranslations('Navigation');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks: Array<{
    id: string;
    href: string | null;
    label: string;
    isAnchor?: boolean;
  }> = [
    { id: 'home', href: '/', label: t('home') },
    { id: 'about', href: '/about', label: t('about') },
    { id: 'services', href: '/services', label: t('services') },
    { id: 'solutions', href: '/solutions', label: t('solutions') },
    { id: 'projects', href: null, label: t('projects') },
    { id: 'insights', href: null, label: t('insights') },
    { id: 'contact', href: '#contact', label: t('contact'), isAnchor: true },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border/70 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-20 sm:h-22 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official RUXIUM TECHNOLOGIES Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90 py-1"
          aria-label={t('homeAriaLabel')}
        >
          <BrandLogo variant="light" size="md" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label={t('mainNavAriaLabel')}>
          {navLinks.map((link) => {
            if (!link.href) {
              return (
                <span
                  key={link.id}
                  aria-disabled="true"
                  title={t('comingSoon')}
                  className="text-sm font-medium text-brand-titanium/55 cursor-default select-none"
                >
                  {link.label}
                </span>
              );
            }

            if (link.isAnchor) {
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-sm font-medium text-brand-titanium transition-colors hover:text-brand-navy"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.id}
                href={link.href}
                className="text-sm font-medium text-brand-titanium transition-colors hover:text-brand-navy"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Language Switcher */}
        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <a
            href="mailto:contact@ruxium.com"
            className={buttonVariants({ size: 'sm', variant: 'primary' })}
          >
            {t('contactCta')}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-brand-navy hover:bg-brand-surface-subtle"
            aria-label={mobileMenuOpen ? t('mobileMenuCloseAriaLabel') : t('mobileMenuOpenAriaLabel')}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-brand-border bg-white px-5 py-6 lg:hidden shadow-lg animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-4" aria-label={t('mainNavAriaLabel')}>
            {navLinks.map((link) => {
              if (!link.href) {
                return (
                  <span
                    key={link.id}
                    aria-disabled="true"
                    title={t('comingSoon')}
                    className="text-base font-medium text-brand-titanium/55 cursor-default select-none"
                  >
                    {link.label}
                  </span>
                );
              }

              if (link.isAnchor) {
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-medium text-brand-navy hover:text-brand-blue"
                  >
                    {link.label}
                  </a>
                );
              }

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-brand-navy hover:text-brand-blue"
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-brand-border">
              <a
                href="mailto:contact@ruxium.com"
                onClick={() => setMobileMenuOpen(false)}
                className={buttonVariants({ className: 'w-full', variant: 'primary' })}
              >
                {t('contactCta')}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
