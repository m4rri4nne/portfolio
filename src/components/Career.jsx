import { useContext } from 'react'
import { AppContext } from '../App'
import { career } from '../data/career'
import { SectionHead } from './Ornaments'

function month(ym, lang) {
  const [y, m] = ym.split('-').map(Number)
  return new Date(y, m - 1).toLocaleDateString(lang, { month: 'short', year: 'numeric' })
}

export default function Career() {
  const { t, lang } = useContext(AppContext)

  return (
    <section id="career">
      <div className="s-inner">
        <SectionHead eyebrow={t['career.eyebrow']} title={t['career.title']} />
        <div className="xp-grid">
          {career.map(job => {
            const current = !job.end
            return (
              <article key={job.company + job.start} className={`card xp-card${current ? ' is-current' : ''}`}>
                <div className="xp-when">
                  {month(job.start, lang)} — {current ? t['career.present'] : month(job.end, lang)}
                </div>
                <h3 className="xp-role">{job.role[lang]}</h3>
                <div className="xp-where">{job.company} · {job.location[lang]}</div>
                <ul className="xp-points">
                  {job.highlights.map(h => <li key={h.en}>{h[lang]}</li>)}
                </ul>
                {job.stack && (
                  <div className="sk-tags">
                    {job.stack.map(s => <span key={s} className="sk-tag">{s}</span>)}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
