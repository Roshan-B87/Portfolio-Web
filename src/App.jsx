import React, { useState, useEffect } from 'react'
import Background from './layout/Background'
import ProgressBar from './layout/ProgressBar'
import Navigation from './layout/Navigation'
import Hero from './layout/Hero'
import About from './layout/About'
import Skills from './layout/Skills'
import Works from './layout/Works'
import Education from './layout/Education'
import Contact from './layout/Contact'

export default function App() {
  const [activeNav, setActiveNav] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-black text-white overflow-x-hidden min-h-screen">
      <Background />
      <ProgressBar progress={scrollProgress} />
      <Navigation activeNav={activeNav} setActiveNav={setActiveNav} />
      <Hero />
      <About />
      <Skills />
      <Works />
      <Education />
      <Contact />
    </div>
  )
}