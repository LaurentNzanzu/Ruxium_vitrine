import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export const proxy = intlMiddleware;
export default intlMiddleware;

export const config = {
  // Match only internationalized pathnames and exclude internal Next.js assets, APIs, and static files
  matcher: ['/', '/(fr|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};
