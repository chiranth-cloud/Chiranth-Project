import { useState, useEffect } from "react";
import Navbar from './components/Navbar/navbar'
import Hero from './components/Hero/hero'
import About from './components/About/about'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/contact'
import Footer from './components/Footer/Footer'


function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
     <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />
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
