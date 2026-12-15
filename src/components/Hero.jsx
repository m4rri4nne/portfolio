import { useContext } from 'react'
import { AppContext } from '../App'
import { Flower } from './Ornaments'
import ScrambleText from './ScrambleText'
import Socials from './Socials'

export default function Hero() {
  const { t } = useContext(AppContext)

  return (
    <section className="hero" id="top">
      <div className="hero-inner">

        <div className="hero-text">
          <p className="hero-eyebrow">{t['hero.eyebrow']}</p>
          <h1 className="hero-name">
            <Flower size={26} className="glow" />{' '}
            <ScrambleText text="Alicia Marianne Gonçalves" delay={500} />
          </h1>
          <p className="hero-role">{t['hero.role']}</p>
          <p className="hero-bio">{t['hero.bio']}</p>
          <a className="hero-talks" href="mailto:aliciadepaulaeng@gmail.com?subject=Palestra">
            <span aria-hidden="true">✦</span> {t['hero.talks']}
          </a>
          <Socials />
          <div className="hero-cta">
            <a href={`${import.meta.env.BASE_URL}alicia_depaula.pdf`} download className="btn btn-primary">⬇ {t['hero.cta4']}</a>
            <a href="#projects" className="btn btn-ghost">{t['hero.cta1']}</a>
          </div>
        </div>

        <div className="avatar-wrap">
          <div className="avatar">
            <div className="avatar-halo" />
            <svg className="avatar-ring" viewBox="0 0 340 340" aria-hidden="true">
              <circle cx="170" cy="170" r="166" fill="none" strokeWidth="2" strokeDasharray="3 14" strokeLinecap="round" />
            </svg>
            <div className="avatar-img">
              <img src="https://avatars.githubusercontent.com/u/57607749?v=4" alt="Alicia Marianne" />
            </div>
            <Flower size={30} className="fl glow" style={{ left: '2%', top: '12%' }} />
            <Flower size={22} className="fl glow" style={{ right: '4%', top: '38%', animationDelay: '-2s' }} />
            <Flower size={18} className="fl glow" style={{ left: '14%', bottom: '8%', animationDelay: '-4s' }} />
          </div>
        </div>

      </div>
    </section>
  )
}
