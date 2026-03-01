import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const education = [
    {
      degree: 'Computer Science and Engineering',
      institution: 'Lovely Professional University',
      location: 'Phagwara, Punjab',
      period: 'Sep 2022 - Present',
      score: 'CGPA: 7.78',
      icon: <FaGraduationCap />,
    },
    {
      degree: '12th with Science',
      institution: 'Saraswati Hr. Sec. School',
      location: 'Satna, Madhya Pradesh',
      period: 'Apr 2020 - Mar 2021',
      score: 'Percentage: 98.20%',
      icon: <FaGraduationCap />,
    },
    {
      degree: '10th',
      institution: 'Saraswati Hr. Sec. School',
      location: 'Satna, Madhya Pradesh',
      period: 'Apr 2018 - Mar 2019',
      score: 'Percentage: 98.60%',
      icon: <FaGraduationCap />,
    },
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Education</h2>
          <p>My academic background</p>
        </motion.div>

        <div className="education-grid">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="education-icon">{edu.icon}</div>
              <div className="education-content">
                <h3>{edu.degree}</h3>
                <h4>{edu.institution}</h4>
                <div className="education-details">
                  <span className="location">
                    <FaMapMarkerAlt /> {edu.location}
                  </span>
                  <span className="period">
                    <FaCalendar /> {edu.period}
                  </span>
                </div>
                <div className="education-score">{edu.score}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;