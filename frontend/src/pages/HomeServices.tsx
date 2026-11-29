import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { problems, urgencies, makeQuotes, Quote } from '../data/homeServices'
import { cities } from '../data/categories'
import { useAuth } from '../context/Auth'
import { useCreateRequest } from '../requestsApi'

export default function HomeServices() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const createRequest = useCreateRequest()
  const [problem, setProblem] = useState('plumbing')
  const [desc, setDesc] = useState('')
  const [city, setCity] = useState(cities[0])
  const [urgency, setUrgency] = useState('normal')
  const [date, setDate] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [chosen, setChosen] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')
  const quotesRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (quotes.length) quotesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [quotes])

  const today = new Date().toISOString().slice(0, 10)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (desc.trim().length < 10) { setErr(t('hs.errDesc')); return }
    if (!date) { setErr(t('hs.errDate')); return }
    setErr(''); setChosen(null); setDone(false)
    setQuotes(makeQuotes(problem, city, urgency))
  }

  const confirm = async () => {
    const q = quotes.find(x => x.artisan.id === chosen)
    if (!user || !q) return
    const label = problems.find(p => p.id === problem)!.name
    const ok = await createRequest(`${label} : ${q.artisan.name} (${q.price} TND)`, date)
    if (ok) setDone(true)
    else setErr(t('ae.error'))
  }

  const delayOf = (q: Quote) => t(`hs.delay.${urgencies.find(u => u.delay === q.delay)?.id ?? 'normal'}`)

  return (
    <div className="wrap page">
      <h1>{t('hs.title')}</h1>
      <p className="muted">{t('hs.demo')}</p>

      <form className="panel booking" onSubmit={submit}>
        <label>{t('hs.type')}
          <select value={problem} onChange={e => setProblem(e.target.value)}>
            {problems.map(p => <option key={p.id} value={p.id}>{t(`hs.prob.${p.id}`)}</option>)}
          </select>
        </label>
        <label>{t('hs.desc')}
          <textarea rows={4} value={desc} onChange={e => setDesc(e.target.value)} placeholder={t('hs.descPh')} />
        </label>
        <label>{t('hs.city')}
          <select value={city} onChange={e => setCity(e.target.value)}>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>{t('hs.urgency')}
          <select value={urgency} onChange={e => setUrgency(e.target.value)}>
            {urgencies.map(u => <option key={u.id} value={u.id}>{t(`hs.urg.${u.id}`)}</option>)}
          </select>
        </label>
        <label>{t('hs.date')}
          <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
        </label>
        <label>{t('hs.photos')}
          <input type="file" accept="image/*" multiple onChange={e => setPhotos(Array.from(e.target.files || []).map(f => f.name))} />
        </label>
        {photos.length > 0 && <p className="muted">{t('hs.photosInfo', { n: photos.length, names: photos.join(', ') })}</p>}
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn">{t('hs.compare')}</button>
      </form>

      {quotes.length > 0 && (
        <section ref={quotesRef} className="quotes">
          <h2>{t('hs.quotes')}</h2>
          {quotes.map(q => (
            <button type="button" key={q.artisan.id} className={'quote' + (chosen === q.artisan.id ? ' on' : '')} onClick={() => { setChosen(q.artisan.id); setDone(false) }}>
              <div><b>{q.artisan.name}</b><br /><span className="muted">{q.artisan.city} · {t('hs.inter', { d: delayOf(q) })}</span></div>
              <b className="price">{t('c.price', { p: q.price })}</b>
            </button>
          ))}
          <p className="muted">{t('hs.note')}</p>

          {done && <p className="ok" role="status">{t('hs.done')}</p>}

          {!user ? (
            <p>{t('hs.loginConfirm')} <Link to="/login" className="link">{t('c.login')}</Link></p>
          ) : user.role !== 'client' ? (
            <p className="err">{t('hs.onlyClient')}</p>
          ) : (
            <button className="btn" disabled={!chosen || done} onClick={confirm}>{chosen ? t('hs.confirm') : t('hs.choose')}</button>
          )}
        </section>
      )}
    </div>
  )
}