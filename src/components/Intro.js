import React from 'react';
import '../styles/intro.css';
 // Replace with your image path

const Intro = () => {
  return (
    <section className="intro-section">
      <div className="intro-content">
        <div className="intro-text-content">
          <h1 className="intro-title">
            Hi, I'm <span className="name-highlight">
              <span className="name-part first">Aksh</span>
              <span className="name-part middle">aya</span>
              <span className="name-part last">Kattamuri</span>
            </span>
          </h1>
          <h2 className="intro-subtitle">Frontend Developer & UI Designer</h2>
          <p className="intro-text">
            I create beautiful, responsive websites with modern technologies.
            Let's build something amazing together!
          </p>
          <div className="intro-cta">
            <a href="Contact" className="btn btn-primary">Contact Me</a>
            <a href="#projects" className="btn btn-secondary">View Work</a>
          </div>
        </div>
        <div className="profile-image-container">
          <img 
            src="./img/akki1.jpg"
            alt="Profile" 
            className="profile-circle" 
          />
        </div>
      </div>
    </section>
  );
};

export default Intro;