import { useContext } from 'react'
import { AppContext } from '../App'

export default function Nav() {
  const { lang, setLang, t } = useContext(AppContext)

  return (
    <nav>
      <a href="#top" className="nav-logo">A<i>.</i>M</a>
      <ul className="nav-links">
        <li><a href="#about">{t['nav.about']}</a></li>
        <li><a href="#career">{t['nav.career']}</a></li>
        <li><a href="#articles">{t['nav.articles']}</a></li>
        <li><a href="#projects">{t['nav.projects']}</a></li>
      </ul>
      <div className="nav-controls">
        {['pt', 'en', 'fr'].map(l => (
          <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <a className="nav-cta" href="#contact">{t['nav.cta']}</a>
    </nav>
  )
}
