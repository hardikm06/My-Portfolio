import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'Personal Goal Tracker',
      description: 'A comprehensive goal tracking application that helps users break down goals into manageable tasks and track progress through milestones.',
      tech: ['Laravel', 'MySQL', 'MVC', 'Bootstrap'],
      github: 'https://github.com/hardikm06/Personal-Goal-Tracker',
      period: 'Feb 2025 - Apr 2025',
      features: [
        'Authentication system',
        'Full CRUD operations for goals and tasks',
        'Milestone tracking',
        'Responsive UI with Bootstrap',
      ],
    },
    {
      title: 'Edu-Tech Website',
      description: 'A fully responsive educational platform designed to provide an engaging learning experience with dynamic course listings.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/hardikm06/EduTech-Website.git',
      period: 'Jun 2024 - Dec 2024',
      features: [
        'Interactive UI for enhanced engagement',
        'Dynamic course filtering',
        'Cross-browser compatibility',
        'Optimized page load speed',
      ],
    },
    {
      title: 'Food Donation System',
      description: 'A web platform connecting food donors with recipients, featuring real-time location tracking and secure authentication.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap', 'Postman'],
      period: 'Jan 2024 - Apr 2024',
      features: [
        'Interactive map for location tracking',
        'Secure user and admin authentication',
        'Real-time donor-recipient matching',
        'Fully responsive design',
      ],
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Projects</h2>
          <p>Some of my recent work</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-period">{project.period}</span>
              </div>
              <p className="project-description">{project.description}</p>
              
              <div className="project-features">
                <h4>Key Features:</h4>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <FaGithub /> Code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                    <FaExternalLinkAlt /> Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;