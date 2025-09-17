import React from 'react';
import { FaBehance, FaDribbble, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import './footer.css';

const Footer = () => {
 

  return (
    <footer  className="footer"
      style={{
        backgroundColor: 'var(--footer-bg)',
        color: 'var(--footer-text)'
      }}>
      <div className="footer-content">
        {/* Intro Text on the left */}
        <div className="intro-text">
          <div className="text-pretitle">Hello</div>
          <h1 className="intro-title">
            I'm Sayana Shabu<br />
          </h1>
        </div>

      </div>
    </footer>
  );
};

export default Footer;