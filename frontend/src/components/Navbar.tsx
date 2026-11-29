import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePrefs, Theme } from '../context/Prefs'
export default function Navbar() {
  const { t } = useTranslation(); const { theme, setTheme, lang, setLang } = usePrefs()
  return (<header className="nav"><div className="wrap nav-in">
    <Link to="/" className="logo">qolli</Link>
    <nav className="links"><Link to="/">{t('nav.home')}</Link><a href="/#categories">{t('nav.explore')}</a><Link to="/pro">{t('nav.pro')}</Link><Link to="/about">{t('nav.about')}</Link></nav>
    <div className="tools">
      <select aria-label="Theme" value={theme} onChange={e => setTheme(e.target.value as Theme)}>{(['light','dark','system'] as Theme[]).map(x => <option key={x} value={x}>{t('theme.' + x)}</option>)}</select>
      <select aria-label="Language" value={lang} onChange={e => setLang(e.target.value)}><option value="fr">FR</option><option value="ar">AR</option></select>
      <Link to="/login" className="btn ghost">{t('nav.login')}</Link><Link to="/register" className="btn">{t('nav.register')}</Link>
    </div></div></header>)
}
