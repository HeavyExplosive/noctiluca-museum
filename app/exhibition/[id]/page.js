import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card } from '@/components/Art';
import { prisma, toW } from '@/lib/db';

export default async function Exhibition({ params }) {
  const x = await prisma.exhibition.findUnique({ where: { id: params.id }, include: { artworks: { where: { status: 'APPROVED' } } } });
  if (!x || x.status !== 'PUBLISHED') notFound();
  return (
    <>
      <div className="page-h"><h1>{x.title}</h1><p>{x.dates} · {x.theme}</p></div>
      <div className="wrap">
        <div className="ex-read"><p className="note">{x.note}</p></div>
        <div className="masonry">{x.artworks.map((a, i) => <Card key={a.id} w={toW(a)} i={i} />)}</div>
        <p className="row"><Link className="btn ghost" href="/exhibition">All exhibitions</Link></p>
      </div>
    </>
  );
}
