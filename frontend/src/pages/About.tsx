import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()
  return (
    <div className="wrap page prose">
      <h1>{t('ab.title')}</h1>
      <p className="lead">{t('ab.lead')}</p>
      <p>{t('ab.p1')}</p>
      <p className="proto">{t('ab.p2')}</p>

      <h2>{t('ab.h1')}</h2>
      <p>{t('ab.t1')}</p>

      <h2>{t('ab.h2')}</h2>
      <ul>
        <li>{t('ab.v1')}</li>
        <li>{t('ab.v2')}</li>
        <li>{t('ab.v3')}</li>
      </ul>
    </div>
  )
}