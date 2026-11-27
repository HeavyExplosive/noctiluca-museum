import { prisma } from '@/lib/db';
import { saveExhibition, toggleExhibition, deleteExhibition } from '@/app/actions';

export default async function AdminExhibitions() {
  const [xs, works] = await Promise.all([
    prisma.exhibition.findMany({ include: { _count: { select: { artworks: true } } }, orderBy: { createdAt: 'desc' } }),
    prisma.artwork.findMany({ where: { status: 'APPROVED' }, orderBy: { title: 'asc' } }),
  ]);
  return (
    <>
      <div className="head"><h2>New exhibition</h2></div>
      <form action={saveExhibition} className="col">
        <div className="two">
          <label>Title<input name="title" required /></label>
          <label>Theme or movement<input name="theme" placeholder="Impressionism" /></label>
          <label>Exhibition period<input name="dates" placeholder="Jan 12 – Apr 30, 2027" /></label>
          <label>Status<select name="status" defaultValue="DRAFT"><option value="DRAFT">Save as draft</option><option value="PUBLISHED">Publish now</option></select></label>
        </div>
        <label>Curatorial note<textarea name="note" rows={3} required /></label>
        <p style={{ color: 'var(--mute)', fontSize: 13, margin: '0 0 8px' }}>Choose artworks. Only approved works with usage permission should be included.</p>
        <div className="checks">
          {works.map((w) => <label key={w.id}><input type="checkbox" name="works" value={w.id} />{w.title}</label>)}
        </div>
        <button className="btn rust">Save exhibition</button>
      </form>
      <div className="head" style={{ marginTop: 32 }}><h2>All exhibitions</h2></div>
      {xs.map((x) => (
        <div className="col" key={x.id} style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 14, flexWrap: 'wrap' }}>
          <span><b>{x.title}</b> <span style={{ color: 'var(--mute)' }}>{x._count.artworks} works · {x.status === 'PUBLISHED' ? 'Published' : 'Draft'}</span></span>
          <span>
            <form className="inline" action={toggleExhibition.bind(null, x.id)}><button className="btn ghost sm">{x.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}</button></form>{' '}
            <form className="inline" action={deleteExhibition.bind(null, x.id)}><button className="btn danger sm">Delete</button></form>
          </span>
        </div>
      ))}
    </>
  );
}
