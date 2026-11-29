import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/Auth'
import { cities } from '../data/categories'
import { Role } from '../data/seed'

const toSmallPhoto = (file: File) => new Promise<string>((resolve, reject) => {
  const img = new Image()
  const url = URL.createObjectURL(file)
  img.onload = () => {
    const s = 256
    const c = document.createElement('canvas')
    c.width = s; c.height = s
    const m = Math.min(img.width, img.height)
    c.getContext('2d')!.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s)
    URL.revokeObjectURL(url)
    resolve(c.toDataURL('image/jpeg', 0.8))
  }
  img.onerror = () => reject(new Error('image'))
  img.src = url
})

export default function Register() {
  const { t } = useTranslation()
  const { user, register } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', city: cities[0], role: 'client' as Role })
  const [photo, setPhoto] = useState('')
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/dashboard" replace />

  const pickPhoto = async (f?: File) => {
    if (!f) return
    if (!f.type.startsWith('image/') || f.size > 5 * 1024 * 1024) { setPhoto(''); setErr(t('rp.errPhoto')); return }
    try { setPhoto(await toSmallPhoto(f)); setErr('') } catch { setPhoto(''); setErr(t('rp.errPhoto')) }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 2) return setErr(t('rg.errName'))
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setErr(t('rg.errEmail'))
    if (form.password.length < 8) return setErr(t('ae.errPassword'))
    if (form.role === 'professional' && !photo) return setErr(t('rp.errPhoto'))
    setBusy(true)
    const code = await register({ ...form, email: form.email.trim(), photo: form.role === 'professional' ? photo : undefined })
    setBusy(false)
    if (code === 'pending') setSent(true)
    else if (code === 'dup') setErr(t('rg.errDup'))
    else if (code) setErr(t(`ae.${code}`))
  }

  if (sent) {
    return (
      <div className="wrap auth">
        <div className="panel">
          <h1>{t('rg.title')}</h1>
          <p className="ok" role="status">{t('rp.sent')}</p>
          <Link to="/login" className="btn">{t('rp.back')}</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="wrap auth">
      <form className="panel" onSubmit={submit}>
        <h1>{t('rg.title')}</h1>
        <p className="muted">{t('ae.regDemo')}</p>
        <div className="tabs" role="tablist" aria-label={t('rg.role')}>
          {(['client', 'professional'] as Role[]).map(r => (
            <button type="button" key={r} role="tab" aria-selected={form.role === r} className={'tab' + (form.role === r ? ' on' : '')} onClick={() => { setForm({ ...form, role: r }); setErr('') }}>
              {t(`rg.${r}`)}
            </button>
          ))}
        </div>
        <label>{t('rg.name')}
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>{t('rg.email')}
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} autoComplete="username" />
        </label>
        <label>{t('ae.password')}
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} autoComplete="new-password" />
        </label>
        <label>{t('rg.city')}
          <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        {form.role === 'professional' && (
          <label>{t('rp.photo')}
            <input type="file" accept="image/*" onChange={e => pickPhoto(e.target.files?.[0])} />
            {photo && <img src={photo} alt="" className="avatar" />}
          </label>
        )}
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn" disabled={busy}>{t('rg.submit')}</button>
        <p className="muted">{t('rg.have')} <Link to="/login" className="link">{t('d.login.title')}</Link></p>
      </form>
    </div>
  )
}