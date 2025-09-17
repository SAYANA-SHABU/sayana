import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const Navbar = ({ activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' }
  ]

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 20px 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background: transparent;
        }
        
        .navbar.scrolled {
          background: rgba(255,255,255,0.95);
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
          padding: 15px 0;
        }
        
        .navbar .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .navbar.scrolled .logo {
          color: #212529;
        }
        
        .nav-links {
          display: flex;
          gap: 30px;
        }
        
        .nav-links a {
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          position: relative;
          transition: all 0.3s ease;
        }
        
        .navbar.scrolled .nav-links a {
          color: #495057;
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #a5d8ff;
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover::after,
        .nav-links a.active::after {
          width: 100%;
        }
        
        .nav-links a:hover {
          color: #a5d8ff;
        }
        
        .navbar.scrolled .nav-links a:hover {
          color: #74c0fc;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #fff;
          font-size: 1.5rem;
          cursor: pointer;
          z-index: 1001;
        }
        
        .navbar.scrolled .mobile-menu-btn {
          color: #212529;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: 70%;
            height: 100vh;
            background: #fff;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 30px;
            transition: all 0.5s ease;
            box-shadow: -5px 0 20px rgba(0,0,0,0.1);
          }
          
          .nav-links.open {
            right: 0;
          }
          
          .nav-links a {
            color: #495057;
            font-size: 1.2rem;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
      
      <div className="container">
        <a href="#home" className="logo">SAYANA SHABU</a>
        
        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => {
                setActiveSection(item.id)
                setMobileMenuOpen(false)
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </motion.nav>
  )
}

export default Navbar