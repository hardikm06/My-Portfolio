import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, FaDatabase, FaTools, FaUsers,
  FaAngular, FaReact, FaNodeJs, FaBootstrap, FaGit, FaLinux, FaJenkins
} from 'react-icons/fa';
import { SiCplusplus, SiJavascript, SiPython, SiPhp, SiMongodb, SiMysql } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaCode />,
      skills: [
        { name: 'C++', icon: <SiCplusplus />, level: 85 },
        { name: 'Java', icon: <FaCode />, level: 80 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 90 },
        { name: 'Python', icon: <SiPython />, level: 75 },
        { name: 'PHP', icon: <SiPhp />, level: 70 },
      ],
    },
    {
      title: 'Technologies/Frameworks',
      icon: <FaTools />,
      skills: [
        { name: 'Angular', icon: <FaAngular />, level: 75 },
        { name: 'React.js', icon: <FaReact />, level: 85 },
        { name: 'Node.js', icon: <FaNodeJs />, level: 80 },
        { name: 'Bootstrap', icon: <FaBootstrap />, level: 90 },
        { name: 'Git/GitHub', icon: <FaGit />, level: 85 },
        { name: 'Linux', icon: <FaLinux />, level: 80 },
        { name: 'Jenkins', icon: <FaJenkins />, level: 70 },
      ],
    },
    {
      title: 'Databases',
      icon: <FaDatabase />,
      skills: [
        { name: 'MySQL', icon: <SiMysql />, level: 85 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 75 },
      ],
    },
    {
      title: 'Soft Skills',
      icon: <FaUsers />,
      skills: [
        { name: 'Leadership', level: 85 },
        { name: 'Adaptability', level: 90 },
        { name: 'Problem-Solving', level: 90 },
        { name: 'Conscientious', level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Skills</h2>
          <p>Technologies and tools I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
            >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: (catIndex * 0.2) + (skillIndex * 0.1) }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">
                        {skill.icon && <span className="skill-icon">{skill.icon}</span>}
                        {skill.name}
                      </span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: (catIndex * 0.2) + (skillIndex * 0.1) }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;