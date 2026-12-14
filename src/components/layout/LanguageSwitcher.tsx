'use client';

import * as React from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const tCommon = useTranslations('Common');
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = React.useTransition();

  const handleLocaleChange = (nextLocale: 'fr' | 'en') => {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div
      role="group"
      aria-label={tCommon('language')}
      className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-white/90 px-2 py-1 text-xs backdrop-blur-sm shadow-sm"
    >
      <Globe className="h-3.5 w-3.5 text-brand-titanium" aria-hidden="true" />
      <button
        type="button"
        disabled={isPending}
        aria-pressed={locale === 'fr'}
        onClick={() => handleLocaleChange('fr')}
        className={`rounded-full px-2.5 py-0.5 font-semibold transition-all ${
          locale === 'fr'
            ? 'bg-brand-navy text-white shadow-sm'
            : 'text-brand-muted hover:text-brand-navy'
        }`}
        aria-label="Basculer vers le français"
      >
        FR
      </button>
      <span className="text-brand-border select-none" aria-hidden="true">|</span>
      <button
        type="button"
        disabled={isPending}
        aria-pressed={locale === 'en'}
        onClick={() => handleLocaleChange('en')}
        className={`rounded-full px-2.5 py-0.5 font-semibold transition-all ${
          locale === 'en'
            ? 'bg-brand-navy text-white shadow-sm'
            : 'text-brand-muted hover:text-brand-navy'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}
