import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiDownload } from 'react-icons/fi'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub ,FaEnvelope} from 'react-icons/fa'
import './Hero.css'
import img4 from '../assets/WhatsApp Image 2025-09-13 at 20.49.18_2b00a972.jpg'
const Hero = ({ setActiveSection }) => {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false
  })

  useEffect(() => {
    if (inView) {
      setActiveSection('home')
    }
  }, [inView, setActiveSection])

  return (
    <section 
      id="home" 
      className="hero" 
       style={{ backgroundColor: 'var(--hero-bg)',color: 'var(--hero-text)'
      }}
    >
      
      <div className="container">
        <motion.div 
          className="profile-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="profile-image">
            <img 
              src="src\assets\WhatsApp Image 2025-09-13 at 20.49.18_2b00a972.jpg"
            />
          </div>
        </motion.div>
        
        <motion.div
          className="content-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="accent-bar"></div>
          <h1>Sayana Shabu</h1>
          <h2>BSc Computer Science Student</h2>
          <p>
            Discover my work and projects that showcase a blend of innovation, skill, and passion for technology.
          </p>
          <p>
            Email : sayana281204@gmail.com
          </p>
          <div className="hero-btns">
           
            <motion.a 
              href="/cv.pdf" 
              download 
              className="btn btn-outline"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiDownload /> Download CV
            </motion.a>
          </div>
          
          <div className="social-links">
            <motion.a 
              href="https://www.linkedin.com/in/sayana-shabu-629435313?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              whileHover={{ y: -3 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a 
              href="https://github.com/SAYANA-SHABU"
              whileHover={{ y: -3 }}
            >
              <FaGithub />
            </motion.a>
             
              </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero 