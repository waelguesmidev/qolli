import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { kinds, listings, Listing, RentalBooking, days, overlaps } from '../data/rental'
import { cities } from '../data/categories'
import { useAuth } from '../context/Auth'
import { useStore } from '../hooks'
import { api, ApiError } from '../api'
import { useCreateRequest } from '../requestsApi'

export default function Rental() {
  const { t } = useTranslation()
  const { user, token } = useAuth()
  const createRequest = useCreateRequest()
  const [rentals, setRentals] = useStore<RentalBooking[]>('qolli.rentals', [])
  const today = new Date().toISOString().slice(0, 10)
  const [kind, setKind] = useState('')
  const [city, setCity] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [sel, setSel] = useState<Listing | null>(null)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sel) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [sel])

  const validDates = !!start && !!end && end > start
  const n = validDates ? days(start, end) : 0
  const free = (l: Listing) => !validDates || !rentals.some(r => r.listingId === l.id && overlaps(r, start, end))
  const unitOne = (l: Listing) => t(l.kind === 'car' ? 're.day' : 're.night')
  const unitMany = (l: Listing) => t(l.kind === 'car' ? 're.days' : 're.nights')
  const unitN = (l: Listing, k: number) => (k > 1 ? unitMany(l) : unitOne(l))

  const list = listings.filter(l =>
    (!kind || l.kind === kind) &&
    (!city || l.city === city) &&
    (!maxPrice || l.price <= Number(maxPrice)))

  const open = (l: Listing) => { setSel(l); setMsg(null) }

  const confirm = async () => {
    if (!user || !sel) return
    if (!validDates) { setMsg({ ok: false, text: t('re.errDates') }); return }
    if (!free(sel)) { setMsg({ ok: false, text: t('re.errTaken') }); return }
    try {
      await api('/rentals', { method: 'POST', token, body: { listing_id: sel.id, start, end } })
    } catch (e) {
      setMsg({ ok: false, text: t(e instanceof ApiError && e.status === 409 ? 're.errTaken' : 'ae.error') })
      return
    }
    setRentals([...rentals, { listingId: sel.id, start, end }])
    const unitFr = sel.kind === 'car' ? 'jour' : 'nuit'
    const ok = await createRequest(
      `Location : ${sel.name} (${n} ${unitFr}${n > 1 ? 's' : ''}, ${n * sel.price} TND)`,
      `${start} → ${end}`,
    )
    setMsg(ok ? { ok: true, text: t('re.success') } : { ok: false, text: t('ae.error') })
  }

  return (
    <div className="wrap page">
      <h1>{t('re.title')}</h1>
      <p className="muted">{t('re.demo')}</p>

      <div className="filters">
        <select value={kind} onChange={e => setKind(e.target.value)} aria-label={t('re.allKinds')}>
          <option value="">{t('re.allKinds')}</option>
          {kinds.map(k => <option key={k.id} value={k.id}>{t(`re.kind.${k.id}`)}</option>)}
        </select>
        <select value={city} onChange={e => setCity(e.target.value)} aria-label={t('c.allCities')}>
          <option value="">{t('c.allCities')}</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="number" min="0" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder={t('re.maxPrice')} aria-label={t('re.maxPrice')} />
      </div>
      <div className="filters">
        <label className="inl">{t('re.from')} <input type="date" min={today} value={start} onChange={e => setStart(e.target.value)} /></label>
        <label className="inl">{t('re.to')} <input type="date" min={start || today} value={end} onChange={e => setEnd(e.target.value)} /></label>
      </div>
      {start && end && !validDates && <p className="err">{t('re.errRange')}</p>}

      {list.length === 0 && <p>{t('re.empty')}</p>}

      <div className="list">
        {list.map(l => (
          <article key={l.id} className="salon">
            <div>
              <h3>{l.name}</h3>
              <p className="muted">{t(`re.kind.${l.kind}`)} · {l.city}</p>
              <p>{l.details}</p>
              <p><b>{t('re.perUnit', { p: l.price, u: unitOne(l) })}</b> · {free(l) ? t('re.avail') : t('re.unavail')}</p>
            </div>
            <button className="btn" disabled={!free(l)} onClick={() => open(l)}>{t('re.book')}</button>
          </article>
        ))}
      </div>

      {sel && (
        <section className="panel booking" ref={panelRef}>
          <div className="panel-head">
            <h2>{sel.name}</h2>
            <button className="btn ghost" onClick={() => setSel(null)}>{t('c.close')}</button>
          </div>
          <p className="muted">{sel.city} · {sel.details}</p>
          <div className="total">
            <span>{validDates ? t('re.calc', { n, u: unitN(sel, n), p: sel.price }) : t('re.chooseDates')}</span>
            <b>{t('re.total', { p: n * sel.price })}</b>
          </div>

          {!user ? (
            <p>{t('re.loginBook')} <Link to="/login" className="link">{t('c.login')}</Link></p>
          ) : user.role !== 'client' ? (
            <p className="err">{t('re.onlyClient')}</p>
          ) : (
            <>
              {msg && <p className={msg.ok ? 'ok' : 'err'} role="status">{msg.text}</p>}
              <button className="btn" onClick={confirm}>{t('re.send')}</button>
            </>
          )}
        </section>
      )}
    </div>
  )
}