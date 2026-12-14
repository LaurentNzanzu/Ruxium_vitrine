import Link from 'next/link';
import { sora, inter } from '@/app/fonts';
import { buttonVariants } from '@/components/ui/Button';
import '@/app/globals.css';

export default function RootNotFound() {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <main className="container mx-auto flex flex-1 min-h-[60vh] flex-col items-center justify-center px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue-text">
            Erreur 404
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl text-foreground">
            Page introuvable
          </h1>
          <p className="mt-4 max-w-md text-sm text-brand-muted">
            La page demandée n’existe pas ou a été déplacée.
          </p>
          <div className="mt-8">
            <Link href="/fr" className={buttonVariants({ variant: 'primary' })}>
              Retour à l’accueil
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
