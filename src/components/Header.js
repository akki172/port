import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import '../styles/header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <div className="logo">Akshaya</div>
          
          {/* Hamburger Menu Button */}
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link to="intro" spy smooth duration={500} onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="skills" spy smooth duration={500} onClick={closeMenu}>
                Skills
              </Link>
            </li>
            <li>
              <Link to="projects" spy smooth duration={500} onClick={closeMenu}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="experience" spy smooth duration={500} onClick={closeMenu}>
                Experience
              </Link>
            </li>
            <li>
              <Link to="certificates" spy smooth duration={500} onClick={closeMenu}>
                Certificates
              </Link>
            </li>
            <li>
              <Link to="contact" spy smooth duration={500} onClick={closeMenu}> {/* Changed to lowercase */}
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;