import Link from 'next/link';
import { Card } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { E } from '@/lib/data';

export default async function Archive({ searchParams }) {
  const q = (searchParams.q || '').trim();
  const era = searchParams.era || 'All';
  const list = await prisma.artwork.findMany({
    where: {
      official: true, status: 'APPROVED',
      ...(era !== 'All' && { era }),
      ...(q && { OR: ['title', 'artist', 'medium', 'era'].map((k) => ({ [k]: { contains: q } })) }),
    },
    orderBy: { createdAt: 'asc' },
  });
  const href = (e) => `/archive?era=${encodeURIComponent(e)}${q ? `&q=${encodeURIComponent(q)}` : ''}`;
  return (
    <>
      <div className="page-h"><h1>Art Archive</h1><p>Discover masterpieces across time, from classical works to contemporary creations.</p></div>
      <div className="wrap">
        <div className="bar">
          <form method="get" style={{ flex: '1 1 260px' }}>
            <input type="hidden" name="era" value={era} />
            <input className="search" style={{ width: '100%' }} type="search" name="q" defaultValue={q} placeholder="Search by artist, artwork, or era" aria-label="Search" />
          </form>
          {['All', ...E].map((e) => <Link key={e} href={href(e)} className={'chip' + (era === e ? ' on' : '')}>{e}</Link>)}
        </div>
        {list.length ? <div className="masonry">{list.map((a, i) => <Card key={a.id} w={toW(a)} i={i} />)}</div>
          : <p className="empty">No works match your search. Try another artist or clear the era filter.</p>}
      </div>
    </>
  );
}
