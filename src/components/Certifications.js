import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCertificate, FaExternalLinkAlt, FaCalendar } from 'react-icons/fa';
import './Certifications.css';

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const certifications = [
    {
      title: 'IBM DevOps and Software Engineering',
      issuer: 'Coursera',
      date: 'Dec 2024',
      link: 'https://coursera.org/verify/professional-cert/T32RSJA7ZM5U',
      credentialId: 'T32RSJA7ZM5U',
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      date: 'Nov 2024',
      link: 'https://onlinecourses.nptel.ac.in/noc24_cs118/course',
    },
    {
      title: 'Building Web Applications in PHP',
      issuer: 'Coursera',
      date: 'Oct 2024',
      link: 'https://coursera.org/verify/SCQLQY7R2OIL',
      credentialId: 'SCQLQY7R2OIL',
    },
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Certifications</h2>
          <p>Professional certifications and achievements</p>
        </motion.div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="certification-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="cert-icon">
                <FaCertificate />
              </div>
              <div className="cert-content">
                <h3>{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-date">
                  <FaCalendar /> {cert.date}
                </div>
                {cert.credentialId && (
                  <div className="cert-id">Credential ID: {cert.credentialId}</div>
                )}
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                  View Certificate <FaExternalLinkAlt />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;