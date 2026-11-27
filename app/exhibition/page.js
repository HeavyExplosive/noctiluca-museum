import Link from 'next/link';
import { Art } from '@/components/Art';
import { prisma, toW, autoBg } from '@/lib/db';

export default async function Exhibitions() {
  const exs = await prisma.exhibition.findMany({ where: { status: 'PUBLISHED' }, include: { artworks: { take: 1 } }, orderBy: { createdAt: 'desc' } });
  return (
    <>
      <div className="page-h"><h1>Exhibitions</h1><p>Digital exhibitions curated by theme, period and movement.</p></div>
      <div className="wrap">
        {exs.length ? (
          <div className="grid3">
            {exs.map((x) => (
              <Link key={x.id} className="ex" href={`/exhibition/${x.id}`}>
                <Art w={x.artworks[0] ? toW(x.artworks[0]) : { bg: autoBg(x.title) }} />
                <div className="t"><h3>{x.title}</h3><small>{x.dates}</small></div>
              </Link>
            ))}
          </div>
        ) : <p className="empty">No exhibitions are published yet.</p>}
      </div>
    </>
  );
}
