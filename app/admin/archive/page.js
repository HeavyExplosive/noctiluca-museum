import { prisma } from '@/lib/db';
import { E } from '@/lib/data';
import { createOfficial, deleteArtwork } from '@/app/actions';

export default async function AdminArchive() {
  const list = await prisma.artwork.findMany({ where: { official: true }, orderBy: { createdAt: 'desc' } });
  return (
    <>
      <div className="head"><h2>Add to the official archive</h2></div>
      <form action={createOfficial} className="col">
        <div className="two">
          <label>Title<input name="title" required /></label>
          <label>Artist<input name="artist" required /></label>
          <label>Year<input name="year" type="number" /></label>
          <label>Era<select name="era" required defaultValue="">{<option value="" disabled>Select era</option>}{E.map((e) => <option key={e}>{e}</option>)}</select></label>
          <label>Medium<input name="medium" /></label>
          <label>Source and attribution<input name="source" required placeholder="Museum, collection or license" /></label>
        </div>
        <label>Image URL (https, optional)<input name="imageUrl" type="url" placeholder="https://" /></label>
        <label>Curatorial note<textarea name="note" rows={3} /></label>
        <button className="btn rust">Add artwork</button>
      </form>
      <div className="head" style={{ marginTop: 32 }}><h2>Archive ({list.length})</h2></div>
      {list.map((a) => (
        <div className="col" key={a.id} style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: 14 }}>
          <span><b>{a.title}</b> <span style={{ color: 'var(--mute)' }}>{a.artist}{a.year ? `, ${a.year}` : ''} · {a.era}</span></span>
          <form action={deleteArtwork.bind(null, a.id)}><button className="btn danger sm">Delete</button></form>
        </div>
      ))}
    </>
  );
}
