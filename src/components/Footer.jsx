import { useContext } from 'react'
import { AppContext } from '../App'
import { Flower } from './Ornaments'
import Socials from './Socials'

export default function Footer() {
  const { t } = useContext(AppContext)

  return (
    <footer id="contact">
      <Flower size={26} className="glow" />
      <Socials className="socials--footer" />
      <p className="footer-copy">
        © {new Date().getFullYear()} <span className="rainbow-text">Alicia Marianne</span> · {t['footer']}
      </p>
    </footer>
  )
}
