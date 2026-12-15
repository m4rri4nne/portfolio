import { createContext, useState } from 'react'
import { translations } from './translations'
import { Sprites } from './components/Ornaments'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import Career from './components/Career'
import Articles from './components/Articles'
import Projects from './components/Projects'
import Footer from './components/Footer'

export const AppContext = createContext()

export default function App() {
  const [lang, setLang] = useState('pt')
  const t = translations[lang]

  return (
    <AppContext.Provider value={{ lang, setLang, t }}>
      <Sprites />
      <Nav />
      <Hero />
      <Ticker />
      <About />
      <Career />
      <Articles />
      <Projects />
      <Footer />
    </AppContext.Provider>
  )
}
