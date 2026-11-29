import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { categories, cities } from '../data/categories'
import { useStore } from '../hooks'

type Application = { id: number; name: string; business: string; cat: string; city: string; desc: string }

export default function BecomePro() {
  const { t } = useTranslation()
  const [apps, setApps] = useStore<Application[]>('qolli.proApplications', [])
  const [form, setForm] = useState({ name: '', business: '', cat: categories[0].id, city: cities[0], desc: '' })
  const [err, setErr] = useState('')
  const [ok, setOk] = useState(false)

  const set = (k: string, v: string) => { setForm({ ...form, [k]: v }); setOk(false) }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 2) return setErr(t('pr.errName'))
    if (form.business.trim().length < 2) return setErr(t('pr.errBusiness'))
    if (form.desc.trim().length < 10) return setErr(t('pr.errDesc'))
    setApps([...apps, { id: Date.now(), ...form }])
    setForm({ name: '', business: '', cat: categories[0].id, city: cities[0], desc: '' })
    setErr(''); setOk(true)
  }

  return (
    <div className="wrap page">
      <h1>{t('pr.title')}</h1>
      <p className="lead">{t('pr.lead')}</p>
      <p className="proto">{t('pr.demo')}</p>

      <form className="panel booking" onSubmit={submit} style={{ marginTop: 20 }}>
        <label>{t('pr.name')}
          <input value={form.name} onChange={e => set('name', e.target.value)} />
        </label>
        <label>{t('pr.business')}
          <input value={form.business} onChange={e => set('business', e.target.value)} />
        </label>
        <label>{t('pr.cat')}
          <select value={form.cat} onChange={e => set('cat', e.target.value)}>
            {categories.map(c => <option key={c.id} value={c.id}>{t(`cats.${c.id}.n`)}</option>)}
          </select>
        </label>
        <label>{t('pr.city')}
          <select value={form.city} onChange={e => set('city', e.target.value)}>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>{t('pr.desc')}
          <textarea rows={4} value={form.desc} onChange={e => set('desc', e.target.value)} placeholder={t('pr.descPh')} />
        </label>
        {err && <p className="err" role="alert">{err}</p>}
        {ok && <p className="ok" role="status">{t('pr.success')}</p>}
        <button className="btn">{t('pr.send')}</button>
        <p className="muted">{t('pr.count', { n: apps.length })}</p>
      </form>
    </div>
  )
}