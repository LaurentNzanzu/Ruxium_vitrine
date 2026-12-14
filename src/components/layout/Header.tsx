'use client';

import * as React from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { buttonVariants } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';

export function Header() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);
  const mobileDialogId = React.useId();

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

  const isLinkActive = (href: string | null, isAnchor?: boolean) =>
    Boolean(
      href &&
        !isAnchor &&
        (pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)))
    );

  const openMobileMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMobileMenuOpen(true);
    closeBtnRef.current?.focus();
  };

  const closeMobileMenu = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  React.useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMobileMenu();
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border/70 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-20 sm:h-[5.5rem] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official RUXIUM TECHNOLOGIES Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90 py-1 shrink-0"
          aria-label={t('homeAriaLabel')}
        >
          <BrandLogo variant="light" size="md" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center lg:flex" aria-label={t('mainNavAriaLabel')}>
          <ul className="flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              if (!link.href) {
                return (
                  <li
                    key={link.id}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap select-none"
                  >
                    <span className="text-sm font-medium text-brand-muted">{link.label}</span>
                    <span className="rounded-full border border-brand-border bg-brand-surface-subtle px-2 py-0.5 text-[0.6875rem] font-semibold leading-none text-brand-muted">
                      {t('soonBadge')}
                    </span>
                  </li>
                );
              }

              if (link.isAnchor) {
                return (
                  <li key={link.id} className="whitespace-nowrap">
                    <a
                      href={link.href}
                      className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-navy"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              }

              const active = isLinkActive(link.href, link.isAnchor);

              return (
                <li key={link.id} className="whitespace-nowrap">
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`text-sm transition-colors ${
                      active
                        ? 'font-semibold text-brand-navy underline decoration-brand-blue-text decoration-2 underline-offset-[6px]'
                        : 'font-medium text-brand-muted hover:text-brand-navy'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Controls & Language Switcher */}
        <div className="hidden items-center gap-3 xl:gap-4 lg:flex shrink-0">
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
            onClick={openMobileMenu}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-brand-navy hover:bg-brand-surface-subtle"
            aria-label={mobileMenuOpen ? t('mobileMenuCloseAriaLabel') : t('mobileMenuOpenAriaLabel')}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileDialogId}
            aria-haspopup="dialog"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible Native Modal Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id={mobileDialogId}
        aria-label={t('mobileNavAriaLabel')}
        onClose={() => setMobileMenuOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMobileMenu();
          }
        }}
        className="mobile-nav-dialog border-s border-brand-border shadow-2xl lg:hidden"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-brand-border pb-4">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 py-1"
                aria-label={t('homeAriaLabel')}
              >
                <BrandLogo variant="light" size="sm" />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMobileMenu}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-brand-navy hover:bg-brand-surface-subtle"
                aria-label={t('mobileMenuCloseAriaLabel')}
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6" aria-label={t('mobileNavAriaLabel')}>
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  if (!link.href) {
                    return (
                      <li key={link.id} className="flex items-center justify-between gap-2 py-1 select-none">
                        <span className="text-base font-medium text-brand-muted">{link.label}</span>
                        <span className="rounded-full border border-brand-border bg-brand-surface-subtle px-2.5 py-0.5 text-xs font-semibold text-brand-muted">
                          {t('soonBadge')}
                        </span>
                      </li>
                    );
                  }

                  if (link.isAnchor) {
                    return (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          onClick={closeMobileMenu}
                          className="block py-1 text-base font-medium text-brand-navy hover:text-brand-blue-text"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  }

                  const active = isLinkActive(link.href, link.isAnchor);

                  return (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        aria-current={active ? 'page' : undefined}
                        className={`block py-1 text-base ${
                          active
                            ? 'border-s-2 border-brand-blue-text ps-3 font-semibold text-brand-navy underline decoration-brand-blue-text decoration-2 underline-offset-4'
                            : 'font-medium text-brand-navy hover:text-brand-blue-text'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="pt-6 border-t border-brand-border">
            <a
              href="mailto:contact@ruxium.com"
              onClick={closeMobileMenu}
              className={buttonVariants({ className: 'w-full', variant: 'primary' })}
            >
              {t('contactCta')}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
