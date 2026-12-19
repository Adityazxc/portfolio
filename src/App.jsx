import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Navbar from './components/layout/navbar'
import Hero from './components/sections/hero'
import About from './components/sections/about'
import Projects from './components/sections/projects'
import Footer from './components/sections/footer'
import Experience from './components/sections/experience'
import { LanguageProvider } from './contexts/LanguageContext'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LanguageProvider>
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Footer />
      </LanguageProvider>
    </>
  )
}

export default App
