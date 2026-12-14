import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { buttonVariants } from '@/components/ui/Button';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue-text">
        {t('badge')}
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl text-foreground">
        {t('title')}
      </h1>
      <p className="mt-4 max-w-md text-sm text-brand-muted">
        {t('description')}
      </p>
      <div className="mt-8">
        <Link href="/" className={buttonVariants({ variant: 'primary' })}>
          {t('backHome')}
        </Link>
      </div>
    </div>
  );
}
