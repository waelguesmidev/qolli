import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/Auth'

export default function PendingPros() {
  const { t } = useTranslation()
  const { users, setUsers } = useAuth()
  const pending = users.filter(u => u.role === 'professional' && u.approval === 'pending')
  const decide = (id: number | string, approval: 'approved' | 'rejected') =>
    setUsers(users.map(u => u.id === id ? { ...u, approval } : u))

  return (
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
            <button className="btn" onClick={() => decide(u.id, 'approved')}>{t('ap.approve')}</button>
            <button className="btn ghost" onClick={() => decide(u.id, 'rejected')}>{t('ap.reject')}</button>
          </div>
        </div>
      ))}
    </section>
  )
}