import { useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes } from 'react-router-dom'
import { useLang } from './i18n.jsx'
import Home from './pages/Home.jsx'
import Checklist from './pages/Checklist.jsx'
import Ask from './pages/Ask.jsx'
import StateMap from './pages/StateMap.jsx'
import { PlanList, PlanForm } from './pages/Plans.jsx'

const THEME_KEY = 'voteready_theme'

function currentTheme() {
  return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light'
}

function ThemeToggle() {
  const { t } = useLang()
  const [theme, setTheme] = useState(currentTheme)
  function flip() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-bs-theme', next)
    try { localStorage.setItem(THEME_KEY, next) } catch { /* storage unavailable */ }
    setTheme(next)
  }
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={t('Switch theme')} aria-pressed={theme === 'dark'}>
      <svg className="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" /></svg>
      <svg className="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  )
}

function Layout() {
  const { lang, toggle, t } = useLang()
  const link = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '')
  return (
    <>
      <a className="skip-link" href="#main">{t('Skip to content')}</a>
      <nav className="navbar navbar-expand-lg site-nav">
        <div className="container">
          <Link className="navbar-brand" to="/"><img src="/logo.svg" alt="" width="34" height="34" />VoteReady</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              <li className="nav-item"><NavLink className={link} to="/checklist">{t('Checklist')}</NavLink></li>
              <li className="nav-item"><NavLink className={link} to="/ask">{t('Ask')}</NavLink></li>
              <li className="nav-item"><NavLink className={link} to="/map">{t('State map')}</NavLink></li>
              <li className="nav-item"><NavLink className={link} to="/plans">{t('Voting plan')}</NavLink></li>
              <li className="nav-item"><a className="nav-link" href="https://voters.eci.gov.in/" target="_blank" rel="noopener">{t('Register ↗')}</a></li>
              <li className="nav-item nav-tools py-2 py-lg-0 ps-lg-2">
                <ThemeToggle />
                <button type="button" id="lang-toggle" className="btn btn-outline-primary lang-toggle" aria-label="Switch language / भाषा बदलें" onClick={toggle}>{lang === 'en' ? 'अ/A' : 'A/अ'}</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  )
}

function NotFound() {
  const { t } = useLang()
  return (
    <main id="main" className="container pb-5 narrow">
      <header className="page-head">
        <h1>{t('Page not found')}</h1>
        <p>{t('The page you are looking for does not exist.')}</p>
      </header>
      <Link className="btn btn-primary" to="/">{t('Back to home')}</Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/ask" element={<Ask />} />
        <Route path="/map" element={<StateMap />} />
        <Route path="/plans" element={<PlanList />} />
        <Route path="/plans/create" element={<PlanForm />} />
        <Route path="/plans/update/:id" element={<PlanForm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
