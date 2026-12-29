import React from 'react';

export default function Footer({ setPage }) {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* වම් පැත්ත - ලොකු Heading + Social Icons */}
        <div className="footer-col footer-col-brand">
          <h2 className="footer-heading">
            The Cutest Little Boss<br />
            Of Our House
          </h2>
          
          <div className="footer-socials">
            <a href="#facebook" className="social-icon" aria-label="Facebook">f</a>
            <a href="#twitter" className="social-icon" aria-label="Twitter">🐦</a>
            <a href="#linkedin" className="social-icon" aria-label="LinkedIn">in</a>
            <a href="#instagram" className="social-icon" aria-label="Instagram">📷</a>
          </div>
        </div>

        {/* මැද පැත්ත - Contact */}
        <div className="footer-col">
          <h3 className="footer-title">Contact</h3>
          <ul className="footer-contact-list">
            <li>buddy@meow.com</li>
            <li>0767156463</li>
            <li>71/3 Henegama,</li>
            <li>Harankahawa, Kandy</li>
          </ul>
        </div>

        {/* දකුණු පැත්ත - Quick Link */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Link</h3>
          <ul className="footer-link-list">
            <li><button onClick={() => setPage('about')}>About Buddy</button></li>
            <li><button onClick={() => setPage('services')}>Services</button></li>
            <li><button onClick={() => setPage('favorites')}>Favourite Things</button></li>
            <li><button onClick={() => setPage('moments')}>Moments</button></li>
            <li><button onClick={() => setPage('contact')}>Contact Us</button></li>
          </ul>
        </div>

      </div>

      {/* පහළ Copyright Bar - රූපයේ වගේම */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          Copyright © 2026 Buddy. All Rights Reserved.
        </p>
        
        <div className="footer-bottom-links">
          <a href="#privacy">Privacy & Policy</a>
          <a href="#terms">Terms</a>
          <a href="#about">About us</a>
          <a href="#faq">FAQ</a>
        </div>
      </div>
    </footer>
  );
}