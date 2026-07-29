import { useState } from 'react'
import Navbar from './components/Header/navbar/navbar'
import Hero from './components/Header/hero/hero'
import About from './components/Header/about/about'
import Skills from './components/Header/Skills/Skills'
import Projects from './components/Projects/Projects'
import Contact from './components/Header/contact/contact'
import Footer from './components/Header/footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Footer />

  


    </>
  )
}

export default App
