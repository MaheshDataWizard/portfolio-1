import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import Education from './components/Education'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import MyWork from './components/MyWork'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NavabarLeft from './components/NavabarLeft'

const App = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

  
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-gradient-to-r from-pink-100 via-white to-pink-50">
      {scrollPosition < 100 ? <Navbar /> : <NavabarLeft />}
      
      <Intro />
      <Education />
      <Skills />
      <Certificates />
      <MyWork />
      <Contact />
      <Footer />

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed right-5 bottom-5 p-3 rounded-full bg-pink-500 text-white shadow-lg 
                   hover:bg-pink-600 hover:scale-110 transition-transform duration-200 ease-in-out"
      >
        ↑
      </button>
    </div>
  )
}

export default App
