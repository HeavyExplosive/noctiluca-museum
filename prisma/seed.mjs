import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();
const src = fs.readFileSync(new URL('../lib/data.js', import.meta.url), 'utf8').replace(/export /g, '');
const { W, COMM, EX } = new Function(src + ';return {W,COMM,EX};')();

const adminEmail = process.env.ADMIN_EMAIL || 'admin@museum.local';
const adminPass = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

await prisma.user.upsert({
  where: { email: adminEmail }, update: {},
  create: { name: 'Museum Admin', email: adminEmail, role: 'ADMIN', passwordHash: await bcrypt.hash(adminPass, 10) },
});
const demo = await prisma.user.upsert({
  where: { email: 'artlover_23@museum.local' }, update: {},
  create: { name: 'artlover_23', email: 'artlover_23@museum.local', passwordHash: await bcrypt.hash(randomUUID(), 10) },
});

for (const w of W) {
  const data = { title: w.t, artist: w.a, year: w.y, era: w.e, medium: w.m, note: w.n, bg: w.bg,
    source: 'Public domain collection', official: true, status: 'APPROVED' };
  await prisma.artwork.upsert({ where: { id: w.id }, update: data, create: { id: w.id, ...data } });
}
for (const c of COMM) {
  const data = { title: c.t, artist: c.a, era: c.e, medium: c.m, bg: c.bg, official: false, status: 'APPROVED', ownerId: demo.id };
  await prisma.artwork.upsert({ where: { id: c.id }, update: data, create: { id: c.id, ...data } });
}
for (const x of EX) {
  const base = { title: x.t, dates: x.d, theme: x.e, note: x.c, status: 'PUBLISHED' };
  const ids = x.w.map((id) => ({ id }));
  await prisma.exhibition.upsert({
    where: { id: x.id },
    update: { ...base, artworks: { set: ids } },
    create: { id: x.id, ...base, artworks: { connect: ids } },
  });
}
console.log(`Seed selesai. Admin: ${adminEmail} (password dari ADMIN_PASSWORD atau ChangeMe123!). Segera ganti password ini.`);
await prisma.$disconnect();