import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/Auth'
import { useAdminUsers } from '../adminApi'
import { Role, User } from '../data/seed'

const ROLES: Role[] = ['client', 'professional', 'admin']
const empty = { name: '', email: '', password: '', role: 'client' as Role, city: '' }

export default function AdminPanel() {
  const { t } = useTranslation()
  const { user: me } = useAuth()
  const { users, error, create, update, remove, decide } = useAdminUsers()
  const [form, setForm] = useState(empty)
  const [edit, setEdit] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [rf, setRf] = useState('')
  const [err, setErr] = useState('')

  const msg = (code: string) =>
    code === 'dup' ? t('d.admin.errDup') : code === 'self' ? t('d.admin.errSelf') : t('ae.error')

  const pending = users.filter(u => u.role === 'professional' && u.approval === 'pending')
  const list = users.filter(u => (!rf || u.role === rf) && (u.name + u.email).toLowerCase().includes(q.toLowerCase()))

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 2) return setErr(t('d.admin.errName'))
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setErr(t('d.admin.errEmail'))
    if (!edit && form.password.length < 8) return setErr(t('ae.errPassword'))
    const code = edit
      ? await update(edit, { name: form.name, email: form.email, role: form.role, city: form.city })
      : await create(form)
    if (code) return setErr(msg(code))
    setForm(empty); setEdit(null); setErr('')
  }

  const toggle = async (u: User) => {
    if (u.id === me?.id) { alert(t('d.admin.errSelf')); return }
    const code = await update(String(u.id), { active: !u.active })
    if (code) alert(msg(code))
  }

  const del = async (u: User) => {
    if (u.id === me?.id) { alert(t('d.admin.errSelf')); return }
    if (!confirm(t('d.admin.confirmDelete', { name: u.name }))) return
    const code = await remove(String(u.id))
    if (code) alert(msg(code))
  }

  return (<>
    <h2>{t('d.admin.users')}</h2>
    {error && <p className="err" role="alert">{t('ae.network')}</p>}

    <section style={{ marginBottom: 28 }}>
      <h2>{t('ap.title')}</h2>
      {pending.length === 0 && <p className="muted">{t('ap.none')}</p>}
      {pending.map(u => (
        <div className="row" key={u.id}>
          <div className="who">
            {u.photo && <img src={u.photo} alt="" className="avatar" />}
            <div><b>{u.name}</b><br /><span className="muted">{u.email} · {u.city}</span></div>
          </div>
          <div className="acts">
            <button className="btn" onClick={() => decide(String(u.id), true)}>{t('ap.approve')}</button>
            <button className="btn ghost" onClick={() => decide(String(u.id), false)}>{t('ap.reject')}</button>
          </div>
        </div>
      ))}
    </section>

    <div className="stats">
      {ROLES.map(r => <div key={r}><b>{users.filter(u => u.role === r).length}</b><span className="muted">{t(`d.role.${r}`)}</span></div>)}
    </div>

    <form className="panel form" onSubmit={save}>
      <h3>{edit ? t('d.admin.edit') : t('d.admin.add')}</h3>
      <input placeholder={t('d.admin.name')} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder={t('d.admin.email')} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      {!edit && <input type="password" placeholder={t('ae.password')} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} autoComplete="new-password" />}
      <input placeholder={t('d.admin.city')} value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
      <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })}>
        {ROLES.map(r => <option key={r} value={r}>{t(`d.role.${r}`)}</option>)}
      </select>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="acts">
        <button className="btn">{edit ? t('d.admin.save') : t('d.admin.addBtn')}</button>
        {edit && <button type="button" className="btn ghost" onClick={() => { setEdit(null); setForm(empty); setErr('') }}>{t('d.admin.cancel')}</button>}
      </div>
    </form>

    <div className="filters">
      <input placeholder={t('d.admin.search')} value={q} onChange={e => setQ(e.target.value)} />
      <select value={rf} onChange={e => setRf(e.target.value)}>
        <option value="">{t('d.admin.allRoles')}</option>
        {ROLES.map(r => <option key={r} value={r}>{t(`d.role.${r}`)}</option>)}
      </select>
    </div>

    <div className="scroll">
      <table>
        <thead><tr><th>{t('d.admin.name')}</th><th>{t('d.admin.email')}</th><th>{t('d.admin.role')}</th><th>{t('d.admin.city')}</th><th>{t('d.admin.status')}</th><th></th></tr></thead>
        <tbody>
          {list.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td><td>{u.email}</td><td>{t(`d.role.${u.role}`)}</td><td>{u.city}</td>
              <td><button className="link" onClick={() => toggle(u)}>{u.active ? t('d.admin.active') : t('d.admin.inactive')}</button></td>
              <td className="acts">
                <button className="link" onClick={() => { setEdit(String(u.id)); setForm({ name: u.name, email: u.email, password: '', role: u.role, city: u.city }) }}>{t('d.admin.editBtn')}</button>
                <button className="link danger" onClick={() => del(u)}>{t('d.admin.delBtn')}</button>
              </td>
            </tr>
          ))}
          {list.length === 0 && <tr><td colSpan={6} className="muted">{t('d.admin.none')}</td></tr>}
        </tbody>
      </table>
    </div>
  </>)
}