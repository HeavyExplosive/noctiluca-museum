'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logout } from '@/app/actions';

const links = [['Home', '/'], ['Archive', '/archive'], ['Exhibition', '/exhibition'], ['Gallery', '/gallery'], ['Upload', '/upload'], ['Collection', '/collection']];

export default function Nav({ user }) {
  const path = usePathname();
  const on = (h) => (h === '/' ? path === '/' : path.startsWith(h) || (h === '/archive' && path.startsWith('/work')));
  const staff = user && (user.role === 'ADMIN' || user.role === 'CURATOR');
  return (
    <nav aria-label="Main">
      <Link className="logo" href="/">NOCTILUCA.</Link>
      {links.map(([n, h]) => <Link key={h} href={h} className={'l' + (on(h) ? ' on' : '')}>{n}</Link>)}
      {staff && <Link href="/admin" className={'l' + (path.startsWith('/admin') ? ' on' : '')}>Admin</Link>}
      {user ? (
        <>
          <Link href="/profile" className="av" aria-label={`Profile of ${user.name}`} />
          <form action={logout}><button className="out">Sign out</button></form>
        </>
      ) : <Link className="btn sm" href="/login">Sign in</Link>}
    </nav>
  );
}
