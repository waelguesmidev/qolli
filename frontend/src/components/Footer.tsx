import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <div>
          <b className="logo">qolli</b>
          <p>{t('ft.tag')}</p>
          <p className="muted">{t('ft.demo')}</p>
        </div>
        <nav aria-label={t('ft.links')}>
          <b>{t('ft.links')}</b>
          <Link to="/about">{t('nav.about')}</Link>
          <Link to="/pro">{t('nav.pro')}</Link>
          <Link to="/login">{t('nav.login')}</Link>
        </nav>
      </div>
      <div className="wrap muted copy">{t('ft.rights', { y: new Date().getFullYear() })}</div>
    </footer>
  )
}