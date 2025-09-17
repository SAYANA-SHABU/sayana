import React from 'react';
import { FaDownload, FaCamera, FaLightbulb, FaHeart, FaBrush, FaEye } from 'react-icons/fa';
import './Abt.css';
import i11 from '../assets/WhatsApp Image 2025-09-17 at 21.17.59_165c6a06.jpg'
const About = () => {
  const cvPdf = "/path/to/your-cv.pdf";

  return (
    <section className="about-section" id="about"  style={{
        backgroundColor: 'var(--about-bg)',
        color: 'var(--about-text)'
      }}>
      <div className="about-container">
        <div className="about-content">
          
          <h2 className="about-title">
            About <span className="highlight-text">Me</span>
          </h2>
          
          <div className="about-paragraphs">
            <p className="about-paragraph highlight">
              <FaEye className="paragraph-icon" />
              Hello! I'm Sayana , An enthusiastic and adaptable B.Sc. Computer Science third-year student with a solid foundation in programming (Java, C, Php, Node.js).I have a solid grasp of the fundamentals of Python programming, enabling me to write clean and efficient code for a variety of applications and key software development concepts. I possess strong problem-solving, teamwork, and leadership skills, with the flexibility to work .
            </p>
            <p className="about-paragraph">
              <FaHeart className="paragraph-icon" />
             Quick to learn new languages and technologies, I am actively applying my knowledge from core subjects like data structures, algorithms, database management, and software engineering to contribute effectively in development projects and stakeholder engagements.
            </p>
          </div>
        </div>
        
        <div className="about-image-section">
          <div className="image-frame">
            <img 
              src={i11}
              alt="Alex Carter working on design"
              className="about-image"
            />
            <div className="image-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;