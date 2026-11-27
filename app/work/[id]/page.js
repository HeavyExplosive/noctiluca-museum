import Link from 'next/link';
import { notFound } from 'next/navigation';
import ShareButton from '@/components/ShareButton';
import Submit from '@/components/Submit';
import { bgOf } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { getSession, isStaff } from '@/lib/auth';
import { toggleLike, addToCollection } from '@/app/actions';

export default async function Work({ params }) {
  const s = await getSession();
  const a = await prisma.artwork.findUnique({ where: { id: params.id }, include: { _count: { select: { likes: true } } } });
  if (!a || (a.status !== 'APPROVED' && !(s && (s.id === a.ownerId || isStaff(s))))) notFound();
  const w = toW(a);
  const [liked, cols] = s ? await Promise.all([
    prisma.like.findUnique({ where: { userId_artworkId: { userId: s.id, artworkId: a.id } } }),
    prisma.collection.findMany({ where: { ownerId: s.id }, orderBy: { name: 'asc' } }),
  ]) : [null, []];
  return (
    <div className="detail">
      <div className="big" style={{ background: bgOf(w) }} />
      <div>
        <Link href={a.official ? '/archive' : '/gallery'} style={{ color: 'var(--mute)', fontSize: 13 }}>Back</Link>
        <h1>{a.title}</h1>
        <div style={{ color: 'var(--mute)' }}>{a.artist}{a.year ? ', ' + a.year : ''}</div>
        <div className="tags"><span className="tag">{a.era}</span><span className="tag">{a.medium}</span></div>
        {a.status !== 'APPROVED' && <div className="banner">Only you and curators can see this work. Status: {a.status.toLowerCase()}.</div>}
        <p>{a.note || a.description || 'Shared by the community.'}</p>
        {a.source && <p className="note">Source and attribution: {a.source}</p>}
        <div className="row">
          {s ? (
            <form action={toggleLike.bind(null, a.id)}><button className="btn ghost">{liked ? '♥ Appreciated' : '♡ Appreciate'} · {a._count.likes}</button></form>
          ) : <Link className="btn ghost" href={`/login?next=/work/${a.id}`}>Sign in to appreciate</Link>}
          <ShareButton />
        </div>
        {s && a.status === 'APPROVED' && (
          <form action={addToCollection.bind(null, a.id)} className="row" style={{ alignItems: 'stretch' }}>
            <select name="existing" aria-label="Collection" style={{ width: 'auto' }} defaultValue="">
              <option value="">Choose collection</option>
              {cols.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
            <input name="newName" placeholder="or new collection name" aria-label="New collection name" style={{ width: 220 }} />
            <Submit>Add to Collection</Submit>
          </form>
        )}
      </div>
    </div>
  );
}
