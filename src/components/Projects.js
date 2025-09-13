// src/components/Projects.js
import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/projects.css';

const projects = [
  {
    id: 1,
    title: 'Hosptial Management',
    description: 'A full-featured online store with cart functionality, product filtering, and payment integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
    githubLink: '#',
    liveDemo: '#',
    image: '/img/hos.jpeg'
  },
  {
    id: 2,
    title: 'Student Result Management',
    description: 'A productivity application for organizing tasks with drag-and-drop functionality and real-time updates.',
    technologies: ['React', 'Firebase', 'Material UI'],
    githubLink: 'https://github.com/akki172/stu-res',
    liveDemo: '#',
    image: '/img/th.jpeg'
  },
    {
    id: 2,
    title: 'Car Rental Management',
    description: 'A productivity application for organizing tasks with drag-and-drop functionality and real-time updates.',
    technologies: ['React', 'Firebase', 'Material UI'],
    githubLink: '#',
    liveDemo: '#',
    image: 'https://tse2.mm.bing.net/th?id=OIP.t3_auAZ3HB99ka6AA8UrqgAAAA&pid=Api&P=0&h=180'
  },
  // Add more projects as needed
];

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState(4);

  const loadMore = () => {
    setVisibleProjects(prev => prev + 2);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-grid">
          {projects.slice(0, visibleProjects).map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="GitHub repository"
                  >
                    <FaGithub /> GitHub
                  </a>
                  <a 
                    href={project.liveDemo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Live demo"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {visibleProjects < projects.length && (
          <div className="load-more">
            <button onClick={loadMore} className="btn btn-secondary">
              Load More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;