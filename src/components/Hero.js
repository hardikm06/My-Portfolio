import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <motion.div
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants}>
            Hi, I'm <span className="highlight">Hardik Mishra</span>
          </motion.h1>
          <motion.h2 variants={itemVariants} className="subtitle">
            Software Support Engineer | Full Stack Developer
          </motion.h2>
          <motion.p variants={itemVariants} className="description">
            Passionate about building innovative solutions and solving complex problems.
            Currently working as a Software Support Engineer Intern at GreyOrange India.
          </motion.p>
          
          <motion.div variants={itemVariants} className="contact-info">
            <div className="contact-item">
              <FaMapMarkerAlt className="icon" />
              <span>Satna, Madhya Pradesh 485001</span>
            </div>
            <div className="contact-item">
              <FaPhone className="icon" />
              <span>+91 8085234626</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="icon" />
              <span>hm658044@gmail.com</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="social-links">
            <a href="https://linkedin.com/in/hardikm06/" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href="https://github.com/hardikm06" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaGithub />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-buttons">
            <a href="#contact" className="btn">Hire Me</a>
            <a href="#projects" className="btn btn-outline">View Projects</a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;