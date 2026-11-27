'use server';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { prisma, autoBg } from '@/lib/db';
import { randomUUID } from 'crypto';
import { createSession, destroySession, getSession, requireStaffDb, requireAdminDb } from '@/lib/auth';

const need = async () => { const s = await getSession(); if (!s) redirect('/login'); return s; };
const staff = async () => { const s = await requireStaffDb(); if (!s) redirect('/'); return s; };
const admin = async () => { const s = await requireAdminDb(); if (!s) redirect('/'); return s; };
const str = (f, k) => String(f.get(k) || '').trim();
const safeNext = (n, fallback) => (n.startsWith('/') && !n.startsWith('//') ? n : fallback);

/* ---------- Auth (UC-06) ---------- */
export async function login(_, f) {
  const email = str(f, 'email').toLowerCase();
  const u = email ? await prisma.user.findUnique({ where: { email } }) : null;
  if (!u || !(await bcrypt.compare(String(f.get('password') || ''), u.passwordHash))) return { error: 'Email or password is incorrect.' };
  await createSession(u);
  redirect(safeNext(str(f, 'next'), u.role === 'USER' ? '/' : '/admin'));
}
export async function register(_, f) {
  const name = str(f, 'name'), email = str(f, 'email').toLowerCase(), pw = String(f.get('password') || '');
  if (name.length < 2) return { error: 'Enter your name.' };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter a valid email address.' };
  if (pw.length < 8) return { error: 'Password must be at least 8 characters.' };
  if (await prisma.user.findUnique({ where: { email } })) return { error: 'That email is already registered. Sign in instead.' };
  const u = await prisma.user.create({ data: { name, email, passwordHash: await bcrypt.hash(pw, 10) } });
  await createSession(u);
  redirect(safeNext(str(f, 'next'), '/'));
}
export async function logout() { destroySession(); redirect('/'); }

/* ---------- Registered user ---------- */
export async function uploadArtwork(_, f) {
  const s = await need();
  const title = str(f, 'title'), era = str(f, 'era'), img = str(f, 'imageData');
  if (!img.startsWith('data:image/jpeg;base64,')) return { error: 'Add a JPG or PNG image to upload.' };
  if (!title || !era) return { error: 'Add a title and choose a category before submitting.' };
  const data = Buffer.from(img.slice(23), 'base64');
  if (!data.length || data.length > 1500000) return { error: 'The image is too large. Try a smaller image.' };
  const id = randomUUID();
  await prisma.artwork.create({ data: { id, title, artist: s.name, era, medium: str(f, 'medium') || 'Mixed media',
    description: str(f, 'description') || null, bg: autoBg(title), ownerId: s.id, status: 'PENDING',
    imageUrl: `/api/img/${id}`, image: { create: { mime: 'image/jpeg', data } } } });
  redirect('/gallery?submitted=1');
}
export async function toggleLike(artworkId) {
  const s = await need();
  const k = { userId_artworkId: { userId: s.id, artworkId } };
  if (await prisma.like.findUnique({ where: k })) await prisma.like.delete({ where: k });
  else await prisma.like.create({ data: { userId: s.id, artworkId } });
  revalidatePath(`/work/${artworkId}`);
}
export async function createCollection(f) {
  const s = await need();
  const name = str(f, 'name');
  if (name) await prisma.collection.upsert({ where: { ownerId_name: { ownerId: s.id, name } }, update: {}, create: { name, ownerId: s.id } });
  revalidatePath('/collection');
}
export async function addToCollection(artworkId, f) {
  const s = await need();
  const name = str(f, 'newName') || str(f, 'existing');
  if (!name) redirect(`/work/${artworkId}`);
  await prisma.collection.upsert({ where: { ownerId_name: { ownerId: s.id, name } },
    update: { artworks: { connect: { id: artworkId } } },
    create: { name, ownerId: s.id, artworks: { connect: { id: artworkId } } } });
  redirect('/collection');
}

/* ---------- Admin / Curator ---------- */
export async function moderate(id, f) {  // UC-16
  await staff();
  const approve = f.get('decision') === 'approve';
  await prisma.artwork.update({ where: { id }, data: approve
    ? { status: 'APPROVED', rejectReason: null }
    : { status: 'REJECTED', rejectReason: str(f, 'reason') || 'Does not meet the publication guidelines.' } });
  revalidatePath('/admin'); revalidatePath('/gallery');
}
export async function createOfficial(f) {  // UC-14
  await staff();
  const title = str(f, 'title'), artist = str(f, 'artist'), era = str(f, 'era'), source = str(f, 'source');
  if (!title || !artist || !era || !source) return;
  const img = str(f, 'imageUrl');
  await prisma.artwork.create({ data: { title, artist, era, source, official: true, status: 'APPROVED',
    year: parseInt(str(f, 'year')) || null, medium: str(f, 'medium') || 'Mixed media', note: str(f, 'note') || null,
    imageUrl: /^https:\/\//.test(img) ? img : null, bg: autoBg(title) } });
  revalidatePath('/admin/archive'); revalidatePath('/archive');
}
export async function deleteArtwork(id) {
  await staff();
  await prisma.artwork.delete({ where: { id } });
  revalidatePath('/admin/archive'); revalidatePath('/archive');
}
export async function saveExhibition(f) {  // UC-17
  await staff();
  const title = str(f, 'title'), note = str(f, 'note');
  if (!title || !note) return;
  await prisma.exhibition.create({ data: { title, note, dates: str(f, 'dates') || 'Dates to be announced', theme: str(f, 'theme') || 'Mixed',
    status: f.get('status') === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT', artworks: { connect: f.getAll('works').map((id) => ({ id: String(id) })) } } });
  revalidatePath('/admin/exhibitions'); revalidatePath('/exhibition');
}
export async function toggleExhibition(id) {
  await staff();
  const x = await prisma.exhibition.findUnique({ where: { id } });
  await prisma.exhibition.update({ where: { id }, data: { status: x.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED' } });
  revalidatePath('/admin/exhibitions'); revalidatePath('/exhibition');
}
export async function deleteExhibition(id) {
  await staff();
  await prisma.exhibition.delete({ where: { id } });
  revalidatePath('/admin/exhibitions'); revalidatePath('/exhibition');
}

export async function setRole(id, f) {  // admin only
  const me = await admin();
  const role = str(f, 'role');
  if (id === me.id || !['USER', 'CURATOR', 'ADMIN'].includes(role)) return;
  await prisma.user.update({ where: { id }, data: { role } });
  revalidatePath('/admin/users');
}
