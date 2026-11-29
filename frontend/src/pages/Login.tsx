import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/Auth'

export default function Login() {
  const { t } = useTranslation()
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/dashboard" replace />

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    const code = await login(email.trim(), password)
    setBusy(false)
    if (!code) { setErr(''); return }
    setErr(t(code === 'pending' || code === 'rejected' ? `ap.${code}` : code === 'disabled' ? 'd.err.disabled' : `ae.${code}`))
  }

  return (
    <div className="wrap auth">
      <form className="panel" onSubmit={submit}>
        <h1>{t('d.login.title')}</h1>
        <p className="muted">{t('ae.loginDemo')}</p>
        <label>{t('d.login.email')}
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" />
        </label>
        <label>{t('ae.password')}
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn" disabled={busy}>{t('d.login.submit')}</button>
        <p className="muted">{t('rg.noAccount')} <Link to="/register" className="link">{t('rg.link')}</Link></p>
      </form>
    </div>
  )
}