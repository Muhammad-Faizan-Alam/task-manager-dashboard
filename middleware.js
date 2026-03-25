import { NextResponse } from 'next/server';

export function middleware(request) {
  // Let client-side auth guards handle routing
  // Middleware runs on server and can't access localStorage
  // Auth checks are handled in layout.jsx files
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};
