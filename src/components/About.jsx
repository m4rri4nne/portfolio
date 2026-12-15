import { useContext } from 'react'
import { AppContext } from '../App'
import { Fan, Flower } from './Ornaments'

const LANGUAGES = [
  ['lang.pt', 'lang.native'],
  ['lang.en', 'lang.advanced'],
  ['lang.fr', 'lang.intermediate'],
]

const STATS = [
  ['5+', 'about.s1'],
  ['3', 'about.s2'],
  ['AWS', 'about.s3'],
  ['He4rt', 'about.s4'],
]

const CARDS = [
  ['about.c1.title', 'about.c1.text'],
  ['about.c2.title', 'about.c2.text'],
]

export default function About() {
  const { t } = useContext(AppContext)

  return (
    <section id="about">
      <div className="s-inner about">
        <div className="about-text">
          <p className="about-eyebrow">{t['about.eyebrow']}</p>
          <h2 className="about-title">
            <Flower size={24} />{t['about.title']}<Flower size={24} />
          </h2>
          <p>{t['about.p1']}</p>
          <p>{t['about.p2']}</p>
          <div className="stats">
            {STATS.map(([value, key]) => (
              <div key={key}><b>{value}</b><small>{t[key]}</small></div>
            ))}
          </div>
          <div className="sk-tags">
            {LANGUAGES.map(([name, level]) => (
              <span key={name} className="sk-tag">{t[name]} · {t[level]}</span>
            ))}
          </div>
        </div>

        <div className="fan"><Fan /></div>

        <div className="about-cards">
          {CARDS.map(([title, text]) => (
            <div key={title} className="card">
              <h3>{t[title]}</h3>
              <p>{t[text]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
