import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { trips, Trip } from '../data/mobility'
import { cities } from '../data/categories'
import { useAuth } from '../context/Auth'
import { useStore } from '../hooks'
import { useCreateRequest } from '../requestsApi'

export default function Mobility() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const createRequest = useCreateRequest()
  const [booked, setBooked] = useStore<Record<string, number>>('qolli.seats', {})
  const today = new Date().toISOString().slice(0, 10)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState(today)
  const [sel, setSel] = useState<Trip | null>(null)
  const [n, setN] = useState(1)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sel) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [sel])

  const left = (tr: Trip) => tr.seats - (booked[`${tr.id}|${date}`] || 0)
  const list = trips.filter(tr => (!from || tr.from === from) && (!to || tr.to === to))

  const open = (tr: Trip) => { setSel(tr); setN(1); setMsg(null) }

  const confirm = async () => {
    if (!user || !sel) return
    if (!date) { setMsg({ ok: false, text: t('mo.errDate') }); return }
    if (n > left(sel)) { setMsg({ ok: false, text: t('mo.errSeats') }); return }
    const ok = await createRequest(
      `Covoiturage ${sel.from} → ${sel.to} (${n} place${n > 1 ? 's' : ''})`,
      `${date} ${sel.time}`,
    )
    if (!ok) { setMsg({ ok: false, text: t('ae.error') }); return }
    const key = `${sel.id}|${date}`
    setBooked({ ...booked, [key]: (booked[key] || 0) + n })
    setMsg({ ok: true, text: t('mo.success') })
  }

  return (
    <div className="wrap page">
      <h1>{t('mo.title')}</h1>
      <p className="proto">{t('mo.proto')}</p>

      <div className="filters">
        <select value={from} onChange={e => setFrom(e.target.value)} aria-label={t('mo.allFrom')}>
          <option value="">{t('mo.allFrom')}</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={to} onChange={e => setTo(e.target.value)} aria-label={t('mo.allTo')}>
          <option value="">{t('mo.allTo')}</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} aria-label={t('mo.dateLabel')} />
      </div>

      {list.length === 0 && <p>{t('mo.empty')}</p>}

      <div className="list">
        {list.map(tr => (
          <article key={tr.id} className="salon">
            <div>
              <h3>{tr.from} → {tr.to}</h3>
              <p className="muted">{t('mo.depart', { t: tr.time, d: tr.driver })}</p>
              <p>{t('mo.perSeat', { p: tr.price, s: left(tr) > 0 ? t('mo.seatsLeft', { n: left(tr) }) : t('mo.full') })}</p>
            </div>
            <button className="btn" disabled={left(tr) <= 0} onClick={() => open(tr)}>{t('mo.view')}</button>
          </article>
        ))}
      </div>

      {sel && (
        <section className="panel booking" ref={panelRef}>
          <div className="panel-head">
            <h2>{sel.from} → {sel.to}</h2>
            <button className="btn ghost" onClick={() => setSel(null)}>{t('c.close')}</button>
          </div>
          <p>
            {t('mo.detail', { date, time: sel.time })}<br />
            {t('mo.driver', { d: sel.driver, c: sel.car })}<br />
            {t('mo.meeting', { m: sel.meeting })}
          </p>

          {!user ? (
            <p>{t('mo.loginReq')} <Link to="/login" className="link">{t('c.login')}</Link></p>
          ) : user.role !== 'client' ? (
            <p className="err">{t('mo.onlyClient')}</p>
          ) : (
            <>
              <label>{t('mo.seats')}
                <select value={n} onChange={e => setN(Number(e.target.value))}>
                  {Array.from({ length: Math.max(left(sel), 1) }, (_, i) => i + 1).map(k => <option key={k} value={k}>{k}</option>)}
                </select>
              </label>
              <div className="total"><b>{t('mo.total', { p: n * sel.price })}</b></div>
              {msg && <p className={msg.ok ? 'ok' : 'err'} role="status">{msg.text}</p>}
              <button className="btn" onClick={confirm}>{t('mo.send')}</button>
            </>
          )}
        </section>
      )}
    </div>
  )
}