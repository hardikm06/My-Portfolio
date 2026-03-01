import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const form = useRef();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    // Replace these with your EmailJS credentials
    emailjs.sendForm(
      'service_euyczo5',
      'template_lctxeaj',
      form.current,
      'eFLpPX6_OXPb-NrRi'
    )
      .then((result) => {
        setSent(true);
        form.current.reset();
        setTimeout(() => setSent(false), 5000);
      }, (error) => {
        setError('Failed to send message. Please try again.');
      })
      .finally(() => {
        setSending(false);
      });
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91 8085234626',
      link: 'tel:+918085234626',
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'hm658044@gmail.com',
      link: 'mailto:hm658044@gmail.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Satna, Madhya Pradesh 485001',
      link: 'https://maps.google.com/?q=Satna,Madhya+Pradesh',
    },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <h2>Contact Me</h2>
          <p>Get in touch with me</p>
        </motion.div>

        <div className="contact-container">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Let's talk about everything!</h3>
            <p>
              I'm currently looking for new opportunities. Whether you have a question or
              just want to say hi, I'll do my best to get back to you!
            </p>

            <div className="info-items">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  className="info-item"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="info-icon">{item.icon}</div>
                  <div className="info-content">
                    <span className="info-label">{item.label}</span>
                    <span className="info-value">{item.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="contact-social">
              <h4>Connect with me</h4>
              <div className="social-links">
                <a href="https://github.com/hardikm06" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaGithub />
                </a>
                <a href="https://linkedin.com/in/hardikm06/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form ref={form} onSubmit={sendEmail} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              
              {error && <div className="error-message">{error}</div>}
              {sent && <div className="success-message">Message sent successfully!</div>}
              
              <button type="submit" className="btn submit-btn" disabled={sending}>
                {sending ? 'Sending...' : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;