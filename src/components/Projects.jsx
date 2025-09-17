import React, { useState } from "react";
import "./Projects.css";

const initialCards = [
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCN_XxhCe3CH5LpiDJHbVhN8cEww440zL-kA&s',
    label: "Automated Gate Pass Management system",
    details:
      "The Automated Gate Pass Management System for college is an ongoing project designed to streamline and digitize the process of issuing, verifying, and tracking gate passes for students, staff, and visitors.",
  },
  {
    img: 'https://www.predictiveanalyticstoday.com/wp-content/uploads/2020/02/Project-Portfolio-Management-316x296.png',
    label: "Portfolio Creation",
    details:
      "The Portfolio Creation Website for Peters Foundation is being developed by a 6-member team to showcase the professional achievements and expertise of individuals with more than 5 years of experience.",
  },
  {
    img: 'https://nexgenme.com/assets/images/canteen-management-system/middle.png',
    label: "Automated Canteen Operating system",
    details:
      "The Canteen Management System for college is an ongoing project aimed at digitalizing food ordering, billing, and payment processes to provide a faster and more convenient service for students and staff.",
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/65899401195ba416670c0913/90ab3595-6830-440b-b6a3-597e3948f9e2/20488.jpg',
    label: "Sporsorship page",
    details:
      "The website page for Peters Foundation is designed to showcase the foundation’s vision, activities, and initiatives to attract and engage potential sponsors.",
  }
];

const Projects = () => {
  const [cards, setCards] = useState(initialCards);

  return (
    <section id="projects" className="projects-section" style={{
        backgroundColor: 'var(--projects-bg)',
        color: 'var(--projects-text)'
      }}>
      <div className="projects-container">
        <h2 className="section-title">My Projects</h2>
        <div className="card-container">
          {cards.map((card, index) => (
            <div 
              className={`card ${index === 2 ? 'centered-card' : ''}`} 
              key={index}
            >
              <div className="card-image-container">
                <img src={card.img} alt={card.label} />
                <div className="card-overlay">
                  <h3>{card.label}</h3>
                  <p className="card-details">{card.details}</p>
                </div>
              </div>
              <p className="card-label">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;