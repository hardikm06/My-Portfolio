import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  const achievements = [
    { label: '98.60%', description: '10th Percentage' },
    { label: '98.20%', description: '12th Percentage' },
    { label: '7.78 CGPA', description: 'Current GPA' },
    { label: '20+', description: 'Issues Resolved Weekly' },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>About Me</h2>
          <p>Get to know me better</p>
        </motion.div>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h3>Who am I?</h3>
            <p>
              I'm a passionate Software Support Engineer and Full Stack Developer with a strong 
              foundation in computer science. Currently working at GreyOrange India, I specialize 
              in diagnosing and resolving production issues, maintaining cloud infrastructure, and 
              building scalable applications.
            </p>
            <p>
              With expertise in both frontend and backend technologies, I love creating elegant 
              solutions to complex problems. My journey in tech has been driven by curiosity and 
              a constant desire to learn and improve.
            </p>
            
            <div className="achievements-grid">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  className="achievement-card"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <h4>{item.label}</h4>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;