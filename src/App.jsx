import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Methodology from './components/Methodology'
import Services from './components/Services'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <div className="blob blob-cyan"></div>
      <div className="blob blob-purple"></div>
      <div className="blob blob-orange"></div>
      
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Methodology />
        <Services />
      </main>
      <Footer />
    </>
  )
}

export default App
