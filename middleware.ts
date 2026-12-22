import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LANGS = ['es', 'en', 'fr', 'it'];
const DEFAULT_LANG = 'es';

// Paths that should be language-prefixed
const LOCALIZED_PATHS = [
  '/noticias', '/equipo', '/servicios', '/programas',
  '/privacidad', '/cookies', '/proteccion-datos', '/aviso-legal',
  '/contractor-profile', '/europapp', '/Tech4TouristGuide',
];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip API routes, assets, _next
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/assets/') ||
    pathname.includes('.') // static files
  ) {
    return NextResponse.next();
  }

  // Already has a valid lang prefix → let through
  const firstSegment = pathname.split('/')[1];
  if (LANGS.includes(firstSegment)) {
    return NextResponse.next();
  }

  // Root → redirect to /es
  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${DEFAULT_LANG}`, req.url));
  }

  // Legacy paths (e.g. /noticias, /equipo, /cookies) → redirect to /es/...
  const isLocalized = LOCALIZED_PATHS.some(p => pathname === p || pathname.startsWith(p + '/'));
  if (isLocalized) {
    return NextResponse.redirect(new URL(`/${DEFAULT_LANG}${pathname}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
