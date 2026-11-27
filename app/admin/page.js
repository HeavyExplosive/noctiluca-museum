import Link from 'next/link';
import { Art } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { moderate } from '@/app/actions';

export default async function Moderation() {
  const [queue, approved, users] = await Promise.all([
    prisma.artwork.findMany({ where: { status: 'PENDING', official: false }, include: { owner: true }, orderBy: { createdAt: 'asc' } }),
    prisma.artwork.count({ where: { status: 'APPROVED' } }),
    prisma.user.count(),
  ]);
  return (
    <>
      <div className="head"><h2>Moderation queue</h2></div>
      <div className="stats"><span><b>{queue.length}</b>Awaiting review</span><span><b>{approved}</b>Published works</span><span><b>{users}</b>Members</span></div>
      {queue.length ? queue.map((a) => (
        <div className="q" key={a.id}>
          <Art w={toW(a)} />
          <div>
            <h3 style={{ fontSize: 22 }}>{a.title}</h3>
            <div style={{ color: 'var(--mute)', fontSize: 13 }}>{a.artist} · {a.era} · {a.medium} · {a.owner?.email}</div>
            <p>{a.description || 'No description.'}</p>
            <form action={moderate.bind(null, a.id)}>
              <textarea name="reason" rows={2} placeholder="Reason shown to the artist if you reject (optional)" aria-label="Rejection reason" />
              <div className="row">
                <button className="btn rust" name="decision" value="approve">Approve</button>
                <button className="btn danger" name="decision" value="reject">Reject</button>
                <Link href={`/work/${a.id}`} style={{ color: 'var(--mute)', fontSize: 13 }}>Open page</Link>
              </div>
            </form>
          </div>
        </div>
      )) : <p className="empty">The queue is empty. New submissions will appear here.</p>}
    </>
  );
}
