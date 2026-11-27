import { prisma } from '@/lib/db';
import { requireAdminDb } from '@/lib/auth';
import { setRole } from '@/app/actions';

export default async function Users() {
  const me = await requireAdminDb();
  if (!me) return <p className="empty">Only administrators can manage member roles.</p>;
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <>
      <div className="head"><h2>Members and roles</h2></div>
      <p style={{ color: 'var(--mute)', maxWidth: '60ch' }}>Curators can moderate works and manage the archive and exhibitions. Administrators can also change roles. Regular members cannot open the admin area.</p>
      {users.map((u) => (
        <form key={u.id} action={setRole.bind(null, u.id)} className="col" style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', padding: 14 }}>
          <span><b>{u.name}</b> <span style={{ color: 'var(--mute)' }}>{u.email}</span></span>
          <span style={{ display: 'flex', gap: 8 }}>
            <select name="role" defaultValue={u.role} disabled={u.id === me.id} aria-label={`Role of ${u.name}`} style={{ width: 'auto' }}>
              <option value="USER">Member</option><option value="CURATOR">Curator</option><option value="ADMIN">Admin</option>
            </select>
            <button className="btn ghost sm" disabled={u.id === me.id}>{u.id === me.id ? 'You' : 'Save'}</button>
          </span>
        </form>
      ))}
    </>
  );
}
