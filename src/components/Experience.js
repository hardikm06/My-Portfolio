import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCalendar, FaMapMarkerAlt, FaDocker, FaLinux, FaDatabase, FaCloud } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: 'Software Support Engineer (Intern)',
      company: 'GreyOrange India',
      location: 'India',
      period: 'July 2025 - Current',
      description: [
        'Diagnosed and resolved 20+ production issues weekly, reducing system downtime by 15%',
        'Assisted in troubleshooting network connectivity and communication between system components',
        'Deployed and maintained containerized services using Docker and Kubernetes',
        'Supported cloud infrastructure and system reliability on Google Cloud Platform (GCP)',
      ],
      techStack: ['Linux', 'SQL', 'Networking', 'Docker', 'Kubernetes', 'GCP'],
      icon: <FaCloud />,
    },
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Experience</h2>
          <p>My professional journey</p>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot">{exp.icon}</div>
              <div className="timeline-content card">
                <div className="timeline-header">
                  <h3>{exp.title}</h3>
                  <div className="timeline-meta">
                    <span className="company">{exp.company}</span>
                    <span className="location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                    <span className="period">
                      <FaCalendar /> {exp.period}
                    </span>
                  </div>
                </div>
                <ul className="timeline-description">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="tech-stack">
                  {exp.techStack.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;