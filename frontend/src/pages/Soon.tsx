import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
export default function Soon() {
  const { t } = useTranslation(); const { id } = useParams()
  return (<div className="wrap soon"><h1>{id ? t(`cats.${id}.n`) : 'QOLLI'}</h1><p>{t('page.soon')}</p><Link className="btn" to="/">{t('page.back')}</Link></div>)
}
