'use client';
import { useState } from 'react';
import { useFormState } from 'react-dom';
import Submit from './Submit';
import { E } from '@/lib/data';
import { uploadArtwork } from '@/app/actions';

// Shrinks the image in the browser (max 1200px, JPEG) so it is small enough to store in the database.
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}

export default function UploadForm() {
  const [st, action] = useFormState(uploadArtwork, {});
  const [name, setName] = useState('');
  const [data, setData] = useState('');
  const [err, setErr] = useState('');

  const pick = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setData(''); setName('');
    if (!/^image\/(jpeg|png)$/.test(f.type)) return setErr('Unsupported file. Upload a JPG or PNG image.');
    if (f.size > 20 * 1048576) return setErr('File is over 20 MB. Choose a smaller file.');
    try { const url = await shrink(f); setData(url); setName(f.name); setErr(''); }
    catch { setErr('This image could not be read. Try another file.'); }
  };

  return (
    <form className="form" action={action}>
      <div className="drop" style={data ? { backgroundImage: `url(${data})` } : undefined}>
        <input type="file" accept="image/jpeg,image/png" onChange={pick} />
        <div>{name || <>Drag and drop your image here, or browse files<br /><small>JPG or PNG, up to 20 MB</small></>}</div>
      </div>
      <div>
        <input type="hidden" name="imageData" value={data} />
        <label>Title<input name="title" placeholder="Enter artwork title" /></label>
        <label>Description<textarea name="description" rows={4} placeholder="Tell us more about your work" /></label>
        <label>Medium<input name="medium" placeholder="Oil, digital, charcoal" /></label>
        <label>Category
          <select name="era" defaultValue="">
            <option value="">Select category</option>
            {E.map((e) => <option key={e}>{e}</option>)}
          </select>
        </label>
        <div className="err">{err || st?.error}</div>
        <Submit className="btn rust">Submit for review</Submit>
      </div>
    </form>
  );
}
