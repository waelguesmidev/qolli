import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './i18n'
import './styles/index.css'
import { PrefsProvider } from './context/Prefs'
import App from './App'
import { AuthProvider } from './context/Auth'
createRoot(document.getElementById('root')!).render(<PrefsProvider><AuthProvider><BrowserRouter><App /></BrowserRouter></AuthProvider></PrefsProvider>)
