import { Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/Auth'
import { useRequests, useOrders } from '../requestsApi'
import AdminPanel from './AdminPanel'

function Client() {
  const { t } = useTranslation()
  const { reqs, setStatus } = useRequests()
  const orders = useOrders()
  return (<>
    <h2>{t('d.client.appointments')}</h2>
    {reqs.length === 0 && <p className="muted">{t('d.client.noAppointments')}</p>}
    {reqs.map(r => (
      <div className="row" key={r.id}>
        <div><b>{r.service}</b><br /><span className="muted">{r.date}</span></div>
        <span className={'st ' + r.status}>{t(`d.status.${r.status}`)}</span>
        {r.status === 'pending' && <button className="btn ghost" onClick={() => setStatus(r.id, 'cancelled')}>{t('d.client.cancel')}</button>}
      </div>
    ))}
    <h2 style={{ marginTop: 28 }}>{t('d.client.orders')}</h2>
    {orders.length === 0 && <p className="muted">{t('d.client.noOrders')}</p>}
    {orders.map(o => (
      <div className="row" key={o.id}>
        <div><b>{o.restaurant}</b><br /><span className="muted">{o.lines.map(l => `${l.qty} × ${l.name}`).join(', ')}<br />{t(`d.mode.${o.mode}`)} · {new Date(o.created).toLocaleString()}</span></div>
        <b>{o.total} TND</b>
        <span className="st pending">{t('d.status.pending')}</span>
      </div>
    ))}
  </>)
}

function Pro() {
  const { t } = useTranslation()
  const { reqs, setStatus } = useRequests()
  const n = reqs.filter(r => r.status === 'pending').length
  return (<>
    <h2>{t('d.pro.requests')}</h2>
    <p className="muted">{t('d.pro.pendingCount', { n })}</p>
    {reqs.map(r => (
      <div className="row" key={r.id}>
        <div><b>{r.client}</b><br /><span className="muted">{r.service} · {r.date}</span></div>
        <span className={'st ' + r.status}>{t(`d.status.${r.status}`)}</span>
        {r.status === 'pending' && (
          <div className="acts">
            <button className="btn" onClick={() => setStatus(r.id, 'accepted')}>{t('d.pro.accept')}</button>
            <button className="btn ghost" onClick={() => setStatus(r.id, 'rejected')}>{t('d.pro.reject')}</button>
          </div>
        )}
      </div>
    ))}
  </>)
}

export default function Dashboard() {
  const { t } = useTranslation()
  const { user, logout, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="wrap dash">
      <div className="dash-head">
        <div>
          <h1>{t(`d.hello.${user.role}`)}, {user.name.split(' ')[0]}</h1>
          <p className="muted">{t('d.space', { role: t(`d.role.${user.role}`) })}</p>
        </div>
        <button className="btn ghost" onClick={logout}>{t('d.logout')}</button>
      </div>
      {user.role === 'client' && <Client />}
      {user.role === 'professional' && <Pro />}
      {user.role === 'admin' && <AdminPanel />}
    </div>
  )
}