import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';

// Add paths that should be protected (require authentication)
const protectedPaths = ['/dashboard', '/api/expenses', '/api/forecast'];

// Add paths that should be accessible only by guests (unauthenticated users)
const guestPaths = ['/login', '/register'];

export async function middleware(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const { pathname } = req.nextUrl;

    const isProtectedPath = protectedPaths.some((path) => pathname.startsWith(path));
    const isGuestPath = guestPaths.some((path) => pathname.startsWith(path));

    if (isProtectedPath) {
      if (!token) {
        const url = new URL('/login', req.url);
        url.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(url);
      }

      const decoded = await verifyToken(token);
      if (!decoded) {
        const url = new URL('/login', req.url);
        url.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(url);
      }
    }

    if (isGuestPath) {
      if (token) {
        const decoded = await verifyToken(token);
        if (decoded) {
          return NextResponse.redirect(new URL('/dashboard', req.url));
        }
      }
    }

    return NextResponse.next();
  } catch (error) {
    console.error('Middleware error:', error);
    // If middleware fails, allow the request to proceed but log the error
    // Alternatively, redirect to an error page or login
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - icon.svg (custom favicon)
     */
    '/((?!_next/static|_next/image|favicon.ico|icon.svg).*)',
  ],
};
