import { Card } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { getSession } from '@/lib/auth';

export default async function Gallery({ searchParams }) {
  const s = await getSession();
  const [items, mine] = await Promise.all([
    prisma.artwork.findMany({ where: { official: false, status: 'APPROVED' }, orderBy: { createdAt: 'desc' } }),
    s ? prisma.artwork.findMany({ where: { ownerId: s.id, status: { not: 'APPROVED' } }, orderBy: { createdAt: 'desc' } }) : [],
  ]);
  return (
    <>
      <div className="page-h"><h1>Open Gallery</h1><p>Works shared by the MUSEUM community. New uploads appear here after a curator approves them.</p></div>
      <div className="wrap">
        {searchParams.submitted && <div className="banner">Submitted. A curator will review your artwork before it appears here.</div>}
        {mine.length > 0 && (
          <>
            <div className="head"><h2>Your submissions</h2></div>
            <div className="masonry" style={{ marginBottom: 36 }}>
              {mine.map((a, i) => (
                <div className="wr" key={a.id}>
                  <span className="pend">{a.status === 'PENDING' ? 'Awaiting review' : 'Not approved'}</span>
                  <Card w={toW(a)} i={i} />
                  {a.status === 'REJECTED' && <small style={{ color: '#e58a74' }}>Reason: {a.rejectReason}</small>}
                </div>
              ))}
            </div>
          </>
        )}
        {items.length ? <div className="masonry">{items.map((a, i) => <Card key={a.id} w={toW(a)} i={i} />)}</div>
          : <p className="empty">No community works yet. Upload yours from the Upload page.</p>}
      </div>
    </>
  );
}
