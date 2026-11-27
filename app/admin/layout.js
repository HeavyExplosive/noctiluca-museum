import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireStaffDb } from '@/lib/auth';

export const metadata = { title: 'Admin | MUSEUM.' };

export default async function AdminLayout({ children }) {
  const s = await requireStaffDb();
  if (!s) redirect('/');
  return (
    <>
      <div className="sub">
        <Link href="/admin">Moderation</Link>
        <Link href="/admin/archive">Archive</Link>
        <Link href="/admin/exhibitions">Exhibitions</Link>
        <Link href="/admin/users">Users</Link>
      </div>
      <div className="wrap">{children}</div>
    </>
  );
}
