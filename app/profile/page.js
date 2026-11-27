import { redirect } from 'next/navigation';
import { Card } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { getSession } from '@/lib/auth';

export default async function Profile() {
  const s = await getSession();
  if (!s) redirect('/login?next=/profile');
  const works = await prisma.artwork.findMany({ where: { ownerId: s.id }, orderBy: { createdAt: 'desc' } });
  const likes = await prisma.like.count({ where: { artwork: { ownerId: s.id } } });
  return (
    <div className="wrap">
      <div className="profile">
        <div className="av" />
        <div><h2>{s.name}</h2><span style={{ color: 'var(--mute)' }}>{s.role === 'USER' ? 'Artist' : s.role.toLowerCase()}</span></div>
        <div className="stat"><span><b>{works.length}</b>Uploads</span><span><b>{likes}</b>Appreciations</span></div>
      </div>
      <div className="head"><h2>Works</h2></div>
      {works.length ? <div className="masonry">{works.map((a, i) => <Card key={a.id} w={toW(a)} i={i} />)}</div>
        : <p className="empty">You have not uploaded anything yet.</p>}
    </div>
  );
}
