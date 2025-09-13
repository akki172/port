import React from 'react';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <div className="contact-section">
      <h2>Get In Touch</h2>
      
      {/* Contact Information */}
      <div className="contact-info">
        <div className="contact-method">
          <FaEnvelope className="contact-icon" />
          <a href="mailto:yourname@email.com">2200031136cseh@gmail.com</a>
        </div>
        
        <div className="contact-method">
          <FaPhone className="contact-icon" />
          <a href="tel:+1234567890">+91 8309887733</a>
        </div>
      </div>

      {/* Social Links */}
      <div className="social-links">
        <a href="https://www.linkedin.com/in/kattamuri-akshaya-5b910b28b/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="social-icon" />
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
          <FaGithub className="social-icon" />
        </a>
        <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer">
          <FaTwitter className="social-icon" />
        </a>
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <p>&copy; {new Date().getFullYear()} Akshaya kattamuri. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Contact;