// src/components/Certificates.js
import React from 'react';
import '../styles/certificates.css';

const certificates = [
  {
    id: 1,
    title: 'Advanced React',
    issuer: 'Coursera',
    date: 'May 2022',
    credential: 'Credential ID: XYZ123',
    link: 'https://drive.google.com/file/d/1oFv8ziAMOZ9DFwzsh_LgZHchcelWya2y/view?usp=sharing'
  },
  {
    id: 2,
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'March 2021',
    credential: 'Credential ID: ABC456',
    link: 'https://drive.google.com/file/d/1SUsuyDur-zQtuI39zpruhoe-wJn0SNOb/view?usp=sharing'
  },
  {
    id: 3,
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'March 2021',
    credential: 'Credential ID: ABC456',
    link: 'https://drive.google.com/file/d/1Gzu4SIIla55s4QyVoNgzg1f2HMJdNxzd/view?usp=sharing'
  },
  {
    id: 3,
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'March 2021',
    credential: 'Credential ID: ABC456',
    link: 'https://drive.google.com/file/d/1EW9TtBEqewnl7WWXfC3zXKYbSUtSD83F/view?usp=sharing'
  },
  
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <h2 className="section-title">Certificates</h2>
      <div className="certificates-grid">
        {certificates.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <h3>{cert.title}</h3>
            <p className="issuer">{cert.issuer}</p>
            <p className="date">{cert.date}</p>
            <p className="credential">{cert.credential}</p>
            <a 
              href={cert.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="view-certificate"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;