import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  // Initialize CSS variables
 
useEffect(() => {
  console.log('Current CSS Variables:');
  const root = document.documentElement;
  console.log('--hero-bg:', getComputedStyle(root).getPropertyValue('--hero-bg'));
  console.log('--about-bg:', getComputedStyle(root).getPropertyValue('--about-bg'));
  // Add others as needed
}, []);
  return (
    <div className="app">
    
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero setActiveSection={setActiveSection} />
      <About setActiveSection={setActiveSection} />
      <Experience setActiveSection={setActiveSection} />
      <Projects setActiveSection={setActiveSection} />
     <Certificates setActiveSection={setActiveSection} />
      <Footer />

    </div>
  )
}

export default App