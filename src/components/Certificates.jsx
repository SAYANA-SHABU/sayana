import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Certificates.css';

// Import your certificate images
import i1 from "../assets/i1.jpg";
import i2 from "../assets/i2.jpg";
import i3 from "../assets/i3.jpg";
import i4 from "../assets/i4.jpg";
import i5 from "../assets/i5.jpg";
import i6 from "../assets/i6.jpg";
import i7 from "../assets/i7.jpg";
import i8 from "../assets/i8.jpg";
import i9 from "../assets/i9.jpg";
import i10 from "../assets/i10.jpg";

const Certificates = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
 const [activeTab, setActiveTab] = useState('Certificates');
  const certificates = [
    {
      id: 1,
      name: "IBM SkillsBuild Winter Certification Program",
      image: i1,
      issuer: "IBM",
    },
    {
      id: 2,
      name: "Data Analytics and Visualization Job",
      image: i2,
      issuer: "Accenture",
    },
    {
      id: 3,
      name: "Web Development",
      image: i3,
      issuer: "Internshala",
    },
    {
      id: 4,
      name: "Inter College Blog Coding",
      image: i4,
      issuer: "St.Mary's College",
    },
    {
      id: 5,
      name: "Data Visualisation: Empowering Business With Effective Insights",
      image: i5,
      issuer: "TATA(Forage)",
    },
    {
      id: 6,
      name: "CSRBOX: Turning Data into Decision using Python",
      image: i6,
      issuer: "IBM",
    },
    {
      id: 7,
      name: "AI for Beginners",
      image: i7,
      issuer: "HP Life",
    },
    {
      id: 8,
      name: "Inter-department typing competition",
      image: i8,
      issuer: "Vimala College",
    },
    {
      id: 9,
      name: "Create a Project Charter with Google Docs",
      image: i9,
      issuer: "Coursera",
    },
    {
      id: 10,
      name: "Build a free website with WordPress",
      image: i10,
      issuer: "Coursera",
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex + 3 >= certificates.length ? 0 : prevIndex + 3
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex - 3 < 0 ? Math.max(0, certificates.length - 3) : prevIndex - 3
    );
  };

  const visibleCertificates = certificates.slice(currentIndex, currentIndex + 3);

  // Function to handle navigation to the certificates section
  const scrollToCertificates = () => {
    const element = document.getElementById('certificates');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">
        <div className="section-header">
          <h3>Certificates</h3>
          <p>My professional achievements and qualifications</p>
        </div>
        
        <div className="certificates-carousel">
          <button className="carousel-btn prev" onClick={prevSlide}>
            <FiChevronLeft />
          </button>
          
          <div className="certificates-grid">
            {visibleCertificates.map((certificate, index) => (
              <motion.div 
                key={certificate.id}
                className="certificate-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="certificate-image">
                  <img src={certificate.image} alt={certificate.name} />
                </div>
                <div className="certificate-content">
                  <h4>{certificate.name}</h4>
                  <div className="certificate-details">
                    <span className="issuer">{certificate.issuer}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <button className="carousel-btn next" onClick={nextSlide}>
            <FiChevronRight />
          </button>
        </div>
        
        <div className="carousel-indicators">
          {Array.from({ length: Math.ceil(certificates.length / 3) }).map((_, index) => (
            <button
              key={index}
              className={`indicator ${currentIndex / 3 === index ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index * 3)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;