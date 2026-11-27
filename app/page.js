import Link from 'next/link';
import { Art, Card } from '@/components/Art';
import { prisma, toW, autoBg } from '@/lib/db';
import { E } from '@/lib/data';

export default async function Home() {
  const [official, exs, comm] = await Promise.all([
    prisma.artwork.findMany({ where: { official: true, status: 'APPROVED' }, orderBy: { createdAt: 'asc' } }),
    prisma.exhibition.findMany({ where: { status: 'PUBLISHED' }, include: { artworks: { take: 1 } }, orderBy: { createdAt: 'desc' }, take: 3 }),
    prisma.artwork.findMany({ where: { official: false, status: 'APPROVED' }, orderBy: { createdAt: 'desc' }, take: 6 }),
  ]);
  const hero = official[1] || official[0];
  return (
    <>
      <section className="hero">
        <Art w={hero ? toW(hero) : { bg: autoBg('museum') }} />
        <div>
          <h1>Where Art<br />Lives Beyond Time.</h1>
          <p>Explore artworks, discover artists, and experience exhibitions across generations.</p>
          <Link className="btn" href="/archive">Explore Museum</Link>
        </div>
      </section>
      <section className="wrap cream">
        <div className="head"><h2>Featured Exhibitions</h2><Link href="/exhibition" className="mute">See all</Link></div>
        {exs.length ? (
          <div className="grid3">
            {exs.map((x) => (
              <Link key={x.id} className="ex" href={`/exhibition/${x.id}`}>
                <Art w={x.artworks[0] ? toW(x.artworks[0]) : { bg: autoBg(x.title) }} />
                <div className="t"><h3>{x.title}</h3><small>{x.dates} · {x.theme}</small></div>
              </Link>
            ))}
          </div>
        ) : <p className="mute">No exhibitions are published yet.</p>}
        <div className="head" style={{ marginTop: 44 }}><h2>Explore by Era</h2><Link href="/archive" className="mute">See all</Link></div>
        <div className="eras">
          {E.map((e) => {
            const a = official.find((o) => o.era === e);
            return (
              <Link key={e} className="era" href={`/archive?era=${e}`}>
                <Art w={a ? toW(a) : { bg: autoBg(e) }} /><span>{e}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="wrap">
        <div className="head"><h2>From the Open Gallery</h2><Link href="/gallery">See all</Link></div>
        {comm.length ? <div className="masonry">{comm.map((a, i) => <Card key={a.id} w={toW(a)} i={i} />)}</div>
          : <p className="empty">No community works yet. Be the first to upload one.</p>}
      </section>
    </>
  );
}
