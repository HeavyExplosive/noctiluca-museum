import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

export async function middleware(req) {
  const t = req.cookies.get('museum_session')?.value;
  let role = null;
  try {
    if (t) {
      const { payload } = await jwtVerify(t, new TextEncoder().encode(process.env.AUTH_SECRET || 'dev-secret-change-me'));
      role = payload.role;
    }
  } catch {}
  const path = req.nextUrl.pathname;
  if (!role) return NextResponse.redirect(new URL('/login?next=' + encodeURIComponent(path), req.url));
  if (path.startsWith('/admin') && role === 'USER') return NextResponse.redirect(new URL('/', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*', '/upload', '/collection', '/profile'] };
