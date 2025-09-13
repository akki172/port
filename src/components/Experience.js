// src/components/Experience.js
import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/experience.css';

const experiences = [
  {
    id: 1,
    role: 'Frontend Developer',
    company: 'Tech Solutions Inc.',
    duration: 'Jan 2021 - Present',
    responsibilities: [
      'Developed and maintained company website using React.js',
      'Collaborated with UX designers to implement responsive designs',
      'Optimized application performance leading to 30% faster load times',
      'Implemented CI/CD pipeline reducing deployment time by 40%'
    ]
  },
  {
    id: 1,
    role: 'Frontend Developer',
    company: 'Tech Solutions Inc.',
    duration: 'Jan 2021 - Present',
    responsibilities: [
      'Developed and maintained company website using React.js',
      'Collaborated with UX designers to implement responsive designs',
      'Optimized application performance leading to 30% faster load times',
      'Implemented CI/CD pipeline reducing deployment time by 40%'
    ]
  },
  // Add more experiences
];

const Experience = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        
        <div 
          ref={ref}
          className={`timeline ${isVisible ? 'visible' : ''}`}
        >
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-content">
                <h3>{exp.role}</h3>
                <h4>{exp.company} <span>• {exp.duration}</span></h4>
                
                <ul className="responsibilities">
                  {exp.responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;