import React from 'react';
import { FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="copyright">
            © {year} Hardik Mishra. All rights reserved.
          </p>
          <p className="made-with">
            Made with <FaHeart className="heart" /> by Hardik Mishra
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;