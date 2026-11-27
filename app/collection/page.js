import Link from 'next/link';
import { Art } from '@/components/Art';
import { prisma, toW } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { createCollection } from '@/app/actions';
import { redirect } from 'next/navigation';

export default async function Collection() {
  const s = await getSession();
  if (!s) redirect('/login?next=/collection');
  const cols = await prisma.collection.findMany({ where: { ownerId: s.id }, include: { artworks: true }, orderBy: { createdAt: 'desc' } });
  return (
    <>
      <div className="page-h"><h1>My Collection</h1><p>Group the works you love by era, medium or mood.</p></div>
      <div className="wrap">
        <form action={createCollection} className="bar">
          <input className="search" name="name" placeholder="New collection name" aria-label="New collection name" required />
          <button className="btn">Create collection</button>
        </form>
        {cols.length ? cols.map((c) => (
          <div className="col" key={c.id}>
            <h3>{c.name}</h3>
            <div className="mini">
              {c.artworks.length ? c.artworks.map((a) => <Link key={a.id} href={`/work/${a.id}`} title={a.title}><Art w={toW(a)} /></Link>)
                : <span className="empty">Empty. Open any artwork and choose Add to Collection.</span>}
            </div>
          </div>
        )) : <p className="empty">No collections yet. Name one above, then add works from the Archive.</p>}
      </div>
    </>
  );
}
