import { PrismaClient } from '@prisma/client';

const g = globalThis;
export const prisma = g.__prisma || (g.__prisma = new PrismaClient());

export const toW = (a) => ({
  id: a.id, t: a.title, a: a.artist, y: a.year, e: a.era, m: a.medium, bg: a.bg,
  n: a.note, d: a.description, imageUrl: a.imageUrl, status: a.status, reason: a.rejectReason,
});

export const autoBg = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  const g2 = (o) => `hsl(${(h + o) % 360} 45% 55%)`;
  return `radial-gradient(ellipse at 25% 30%,${g2(0)} 0,transparent 55%),radial-gradient(ellipse at 75% 70%,${g2(140)} 0,transparent 55%),linear-gradient(135deg,hsl(${h} 35% 18%),hsl(${(h + 60) % 360} 40% 12%))`;
};
