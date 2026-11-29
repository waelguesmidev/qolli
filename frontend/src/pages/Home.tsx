import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, ListChecks, CalendarCheck, LayoutDashboard, Eye, BadgeCheck, MessageSquareText } from 'lucide-react'
import { categories, cities } from '../data/categories'

export default function Home() {
  const { t } = useTranslation()
  const nav = useNavigate()
  const [cat, setCat] = useState('beauty')
  const [city, setCity] = useState(cities[0])

  const steps = [
    { icon: ListChecks, t: 'hw.s1t', d: 'hw.s1d' },
    { icon: CalendarCheck, t: 'hw.s2t', d: 'hw.s2d' },
    { icon: LayoutDashboard, t: 'hw.s3t', d: 'hw.s3d' },
  ]
  const trust = [
    { icon: Eye, t: 'tr.t1t', d: 'tr.t1d' },
    { icon: BadgeCheck, t: 'tr.t2t', d: 'tr.t2d' },
    { icon: MessageSquareText, t: 'tr.t3t', d: 'tr.t3d' },
  ]

  return (<>
    <section className="hero"><div className="wrap">
      <h1>{t('hero.title')}</h1>
      <form className="search" onSubmit={e => { e.preventDefault(); nav(`/c/${cat}?city=${city}`) }}>
        <select aria-label={t('hero.service')} value={cat} onChange={e => setCat(e.target.value)}>
          {categories.map(c => <option key={c.id} value={c.id}>{t(`cats.${c.id}.n`)}</option>)}
        </select>
        <select aria-label={t('hero.city')} value={city} onChange={e => setCity(e.target.value)}>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="btn"><Search size={18} />{t('hero.go')}</button>
      </form>
    </div></section>

    <section id="categories" className="wrap cats">
      <h2>{t('cats.title')}</h2>
      <div className="grid">
        {categories.map(c => {
          const [a, b] = c.g.split(',')
          const I = c.icon
          return (
            <Link key={c.id} to={`/c/${c.id}`} className="card"
              style={{ backgroundImage: `linear-gradient(180deg,transparent 30%,rgba(6,69,54,.88)),url(/images/${c.id}.jpg),linear-gradient(135deg,${a},${b})` }}>
              <span className={`badge ${c.status}`}>{t(`status.${c.status}`)}</span>
              <I size={28} />
              <h3>{t(`cats.${c.id}.n`)}</h3>
              <p>{t(`cats.${c.id}.d`)}</p>
            </Link>
          )
        })}
      </div>
    </section>

    <section className="wrap block">
      <h2>{t('hw.title')}</h2>
      <div className="trio">
        {steps.map(s => { const I = s.icon; return (
          <div className="mini" key={s.t}><I size={26} /><h3>{t(s.t)}</h3><p className="muted">{t(s.d)}</p></div>
        ) })}
      </div>
    </section>

    <section className="wrap block">
      <h2>{t('tr.title')}</h2>
      <div className="trio">
        {trust.map(s => { const I = s.icon; return (
          <div className="mini" key={s.t}><I size={26} /><h3>{t(s.t)}</h3><p className="muted">{t(s.d)}</p></div>
        ) })}
      </div>
    </section>

    <section className="wrap block">
      <div className="cta">
        <div>
          <h2>{t('cta.title')}</h2>
          <p>{t('cta.text')}</p>
        </div>
        <Link to="/pro" className="btn light">{t('cta.btn')}</Link>
      </div>
    </section>
  </>)
}