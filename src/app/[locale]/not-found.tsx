import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">404 Error</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl text-foreground">
        Page Introuvable / Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-brand-muted">
        La page demandée n’existe pas ou a été déplacée. / The requested page could not be found.
      </p>
      <div className="mt-8">
        <Link href="/">
          <Button variant="primary">
            Retour à l’accueil / Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
