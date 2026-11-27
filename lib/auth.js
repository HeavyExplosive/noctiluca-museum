import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { prisma } from './db';

const COOKIE = 'museum_session';
const key = () => {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === 'production') throw new Error('AUTH_SECRET belum diatur');
  return new TextEncoder().encode(s || 'dev-secret-change-me');
};

export async function createSession(user) {
  const token = await new SignJWT({ role: user.role, name: user.name })
    .setProtectedHeader({ alg: 'HS256' }).setSubject(user.id).setExpirationTime('7d').sign(key());
  cookies().set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function getSession() {
  const t = cookies().get(COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, key());
    return { id: payload.sub, role: payload.role, name: payload.name };
  } catch { return null; }
}
export const destroySession = () => cookies().delete(COOKIE);
export const isStaff = (s) => !!s && (s.role === 'ADMIN' || s.role === 'CURATOR');

// Verifies the role against the database (a stale or forged token never grants admin access).
async function roleFromDb(s) {
  if (!s) return null;
  const u = await prisma.user.findUnique({ where: { id: s.id }, select: { role: true } });
  return u ? u.role : null;
}
export async function requireStaffDb() {
  const s = await getSession();
  const r = await roleFromDb(s);
  return r === 'ADMIN' || r === 'CURATOR' ? s : null;
}
export async function requireAdminDb() {
  const s = await getSession();
  return (await roleFromDb(s)) === 'ADMIN' ? s : null;
}
