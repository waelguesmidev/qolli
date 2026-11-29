import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { salons, slots, Salon } from '../data/beauty'
import { cities } from '../data/categories'
import { useAuth } from '../context/Auth'
import { useStore } from '../hooks'
import { seedReqs, Req } from '../data/seed'
import { useCreateRequest } from '../requestsApi'

const minPrice = (s: Salon) => Math.min(...s.services.map(x => x.price))

export default function Beauty() {
  const { t } = useTranslation()
  const { user } = useAuth()
    const createRequest = useCreateRequest()
  const [reqs, setReqs] = useStore<Req[]>('qolli.reqs', seedReqs)
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')
  const [sort, setSort] = useState('name')
  const [sel, setSel] = useState<Salon | null>(null)
  const [service, setService] = useState('')
  const [pro, setPro] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sel) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [sel])

  const list = useMemo(() => {
    const k = q.trim().toLowerCase()
    return salons
      .filter(s => (!city || s.city === city) &&
        (!k || s.name.toLowerCase().includes(k) || s.pros.some(p => p.toLowerCase().includes(k))))
      .sort((a, b) => sort === 'price' ? minPrice(a) - minPrice(b) : a.name.localeCompare(b.name))
  }, [q, city, sort])

  const open = (s: Salon) => { setSel(s); setService(''); setPro(''); setDate(''); setTime(''); setMsg(null) }

    const confirm = async () => {
    if (!user) return
    if (!service || !pro || !date || !time) { setMsg({ ok: false, text: t('be.fill') }); return }
    const ok = await createRequest(`${service} chez ${sel!.name} (${pro})`, `${date} ${time}`)
    setMsg(ok ? { ok: true, text: t('be.success') } : { ok: false, text: t('ae.error') })
  }

  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="wrap page">
      <h1>{t('be.title')}</h1>
      <p className="muted">{t('be.demo')}</p>

      <div className="filters">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('be.search')} />
        <select value={city} onChange={e => setCity(e.target.value)} aria-label="city">
          <option value="">{t('c.allCities')}</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label={t('be.sort')}>
          <option value="name">{t('be.sortName')}</option>
          <option value="price">{t('be.sortPrice')}</option>
        </select>
      </div>

      {list.length === 0 && <p>{t('be.empty')}</p>}

      <div className="list">
        {list.map(s => (
          <article key={s.id} className="salon">
            <div>
              <h3>{s.name}</h3>
              <p className="muted">{s.city} · {s.pros.join(', ')}</p>
              <p>{t('be.from', { p: minPrice(s) })}</p>
            </div>
            <button className="btn" onClick={() => open(s)}>{t('be.book')}</button>
          </article>
        ))}
      </div>

      {sel && (
        <section className="panel booking" ref={panelRef}>
          <div className="panel-head">
            <h2>{sel.name}</h2>
            <button className="btn ghost" onClick={() => setSel(null)}>{t('c.close')}</button>
          </div>

          {!user ? (
            <p>{t('be.loginBook')} <Link to="/login" className="link">{t('c.login')}</Link></p>
          ) : user.role !== 'client' ? (
            <p className="err">{t('be.onlyClient')}</p>
          ) : (
            <>
              <label>{t('be.service')}
                <select value={service} onChange={e => setService(e.target.value)}>
                  <option value="">{t('be.choose')}</option>
                  {sel.services.map(x => (
                    <option key={x.name} value={x.name}>{t(`be.svc.${x.name}`, x.name)} : {t('c.price', { p: x.price })}</option>
                  ))}
                </select>
              </label>
              <label>{t('be.pro')}
                <select value={pro} onChange={e => setPro(e.target.value)}>
                  <option value="">{t('be.choose')}</option>
                  {sel.pros.map(p => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label>{t('c.date')}
                <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
              </label>
              <div>
                <p className="muted">{t('c.hour')}</p>
                <div className="slots">
                  {slots.map(s => (
                    <button key={s} type="button" className={'slot' + (time === s ? ' on' : '')} onClick={() => setTime(s)}>{s}</button>
                  ))}
                </div>
              </div>
              {msg && <p className={msg.ok ? 'ok' : 'err'} role="status">{msg.text}</p>}
              <button className="btn" onClick={confirm}>{t('be.confirm')}</button>
            </>
          )}
        </section>
      )}
    </div>
  )
}