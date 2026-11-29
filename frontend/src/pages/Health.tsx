import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { restos, Resto, DELIVERY_FEE } from '../data/food'
import { cities } from '../data/categories'
import { useAuth } from '../context/Auth'
import { api } from '../api'

export default function Food() {
  const { t } = useTranslation()
  const { user, token } = useAuth()
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')
  const [sel, setSel] = useState<Resto | null>(null)
  const [qty, setQty] = useState<Record<string, number>>({})
  const [mode, setMode] = useState<'pickup' | 'delivery'>('pickup')
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sel) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [sel])

  const list = restos.filter(r =>
    (!city || r.city === city) &&
    (r.name + r.cuisine).toLowerCase().includes(q.trim().toLowerCase()))

  const open = (r: Resto) => { setSel(r); setQty({}); setMode('pickup'); setMsg(null) }

  const change = (id: string, d: number) => {
    setQty(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + d) }))
    setMsg(null)
  }

  const lines = sel ? sel.dishes.filter(d => qty[d.id] > 0).map(d => ({ name: d.name, qty: qty[d.id], price: d.price })) : []
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0)
  const fee = mode === 'delivery' && subtotal > 0 ? DELIVERY_FEE : 0
  const total = subtotal + fee

  const confirm = async () => {
    if (!user || !sel) return
    if (lines.length === 0) { setMsg({ ok: false, text: t('fo.emptyCart') }); return }
    try {
      await api('/orders', { method: 'POST', token, body: { restaurant: sel.name, lines, mode } })
    } catch {
      setMsg({ ok: false, text: t('ae.error') })
      return
    }
    setQty({})
    setMsg({ ok: true, text: t('fo.success') })
  }

  return (
    <div className="wrap page">
      <h1>{t('fo.title')}</h1>
      <p className="muted">{t('fo.demo')}</p>

      <div className="filters">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('fo.search')} />
        <select value={city} onChange={e => setCity(e.target.value)} aria-label="city">
          <option value="">{t('c.allCities')}</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {list.length === 0 && <p>{t('fo.empty')}</p>}

      <div className="list">
        {list.map(r => (
          <article key={r.id} className="salon">
            <div>
              <h3>{r.name}</h3>
              <p className="muted">{r.city} · {r.cuisine}</p>
            </div>
            <button className="btn" onClick={() => open(r)}>{t('fo.menu')}</button>
          </article>
        ))}
      </div>

      {sel && (
        <section className="panel booking" ref={panelRef}>
          <div className="panel-head">
            <h2>{sel.name}</h2>
            <button className="btn ghost" onClick={() => setSel(null)}>{t('c.close')}</button>
          </div>

          {sel.dishes.map(d => (
            <div className="dish" key={d.id}>
              <div><b>{d.name}</b><br /><span className="muted">{t('c.price', { p: d.price })}</span></div>
              <div className="qty">
                <button type="button" aria-label={t('fo.remove', { n: d.name })} onClick={() => change(d.id, -1)}>−</button>
                <span>{qty[d.id] || 0}</span>
                <button type="button" aria-label={t('fo.add', { n: d.name })} onClick={() => change(d.id, 1)}>+</button>
              </div>
            </div>
          ))}

          <div className="modes">
            <label><input type="radio" name="mode" checked={mode === 'pickup'} onChange={() => setMode('pickup')} /> {t('fo.pickup')}</label>
            <label><input type="radio" name="mode" checked={mode === 'delivery'} onChange={() => setMode('delivery')} /> {t('fo.delivery', { p: DELIVERY_FEE })}</label>
          </div>

          <div className="total">
            <span>{t('fo.sub', { p: subtotal })}</span>
            {fee > 0 && <span>{t('fo.deliv', { p: fee })}</span>}
            <b>{t('fo.total', { p: total })}</b>
          </div>

          {msg && <p className={msg.ok ? 'ok' : 'err'} role="status">{msg.text}</p>}

          {!user ? (
            <p>{t('fo.loginOrder')} <Link to="/login" className="link">{t('c.login')}</Link></p>
          ) : user.role !== 'client' ? (
            <p className="err">{t('fo.onlyClient')}</p>
          ) : (
            <button className="btn" onClick={confirm}>{t('fo.confirm')}</button>
          )}
        </section>
      )}
    </div>
  )
}