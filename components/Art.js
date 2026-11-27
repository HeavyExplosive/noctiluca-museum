import Link from 'next/link';
import { RATIOS } from '@/lib/data';

export const bgOf = (w) =>
  w.imageUrl ? `url("${w.imageUrl.replace(/"/g, '%22')}") center/cover, ${w.bg}` : w.bg;

export function Art({ w, ratio }) {
  return <div className="art" style={{ background: bgOf(w), aspectRatio: ratio }} />;
}

export function Card({ w, i = 0 }) {
  return (
    <Link className="card" href={`/work/${w.id}`}>
      <Art w={w} ratio={RATIOS[i % 4]} />
      <div className="cap">
        <b>{w.t}</b>
        <small>{w.a}{w.y ? ', ' + w.y : ''}</small>
      </div>
    </Link>
  );
}
