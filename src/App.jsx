import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="w-full bg-white text-gray-700">
      <Header />
      <main>
        <Hero />
        <Featured />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
