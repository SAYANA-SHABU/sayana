import React, { useState } from 'react';
import './Experience.css';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('experience');
  const [showExpForm, setShowExpForm] = useState(false);
  const [showEduForm, setShowEduForm] = useState(false);
  
  const [experiences, setExperiences] = useState([
    {
      year: 'Apr 2025 - May 2025 ',
      role: 'Web developer intern, Social media handling',
      company: 'Peters Foundation, Thrissur',
    },
    {
      year: 'Apr 2024 - May 2024',
      role: 'Data verification and analysation',
      company: 'Ollukkara corporation office, Thrissur',
    }
  ]);

  const [educations, setEducations] = useState([
    {
      year: 'Jun 2023 - Present',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Vimala College (Autonomous), Thrissur',
    },
    {
      year: 'Jul 2021 - May 2023',
      degree: 'Plus Two',
      institution: 'Chaldean Syrian Higher Secondary School, Thrissur',
      Score: '90.25%'
    },
     {
      year: 'Jun 2020 - May 2021',
      degree: 'SSLC',
      institution: 'Holy Family CGHS Thrissur, CHEMBUKAVU, Thrissur',
      Score: '95%'
    }
  ]);

  const [newExperience, setNewExperience] = useState({ 
    year: '',
    role: '',
    company: '',
    description: '' 
  });

  const [newEducation, setNewEducation] = useState({
    year: '',
    degree: '',
    institution: '',
    description: '' 
  });

  const handleExpInputChange = (e) => {
    const { name, value } = e.target;
    setNewExperience(prev => ({ ...prev, [name]: value }));
  };

  const handleEduInputChange = (e) => {
    const { name, value } = e.target;
    setNewEducation(prev => ({ ...prev, [name]: value }));
  };

  const handleExpSubmit = (e) => {
    e.preventDefault();
    setExperiences(prev => [newExperience, ...prev]);
    setNewExperience({ year: '', role: '', company: '', description: '' });
    setShowExpForm(false);
  };

  const handleEduSubmit = (e) => {
    e.preventDefault();
    setEducations(prev => [newEducation, ...prev]);
    setNewEducation({ year: '', degree: '', institution: '', description: '' });
    setShowEduForm(false);
  };

  return (
 <section className="experience-section" id="experience" style={{
  backgroundColor: 'var(--experience-bg)',
  color: 'var(--experience-text)'
}}>
      <div className="experience-container">
        <div className="section-header">
          <h3>{activeTab === 'experience' ? 'Internship' : 'Education'}</h3>
          <div className="tab-buttons">
            <button 
              className={`tab-button ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Internship
            </button>
            <button 
              className={`tab-button ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
          </div>
        </div>
        
        <div className="timeline">
          {activeTab === 'experience' ? (
            <>
              {experiences.map((item, index) => (
                <div className="timeline-item" key={`exp-${index}`}>
                  <div className="timeline-icon">
                    <i className="fas fa-briefcase"></i>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-year">{item.year}</div>
                    <h4 className="timeline-role">{item.role}</h4>
                    <div className="timeline-company">{item.company}</div>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </div>
              ))}
              
               
            </>
          ) : (
            <>
              {educations.map((item, index) => (
                <div className="timeline-item" key={`edu-${index}`}>
                  <div className="timeline-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-year">{item.year}</div>
                    <h4 className="timeline-role">{item.degree}</h4>
                    <div className="timeline-company">{item.institution}</div>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </div>
              ))}              
                                     
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;