import { prisma } from '@/lib/db';
import { getSession, isStaff } from '@/lib/auth';

export async function GET(_req, { params }) {
  const a = await prisma.artwork.findUnique({ where: { id: params.id }, select: { status: true, ownerId: true, image: true } });
  if (!a || !a.image) return new Response('Not found', { status: 404 });
  const approved = a.status === 'APPROVED';
  if (!approved) {
    const s = await getSession();
    if (!(s && (s.id === a.ownerId || isStaff(s)))) return new Response('Not found', { status: 404 });
  }
  return new Response(a.image.data, { headers: {
    'Content-Type': a.image.mime,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': approved ? 'public, max-age=3600' : 'private, no-store',
  } });
}
