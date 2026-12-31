import React from 'react';

export default function Footer({ setPage }) {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        {/* Left - Brand & Socials */}
        <div className="footer-col footer-col-brand">
          <div className="footer-brand-logo">
            <span>🐾</span> Buddy World
          </div>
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

        {/* Middle - Contact */}
        <div className="footer-col">
          <h3 className="footer-title">Contact</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="footer-contact-icon">📧</span>
              <a href="mailto:buddy@meow.com">buddy@meow.com</a>
            </li>
            <li>
              <span className="footer-contact-icon">📱</span>
              <a href="tel:0767156463">076 715 6463</a>
            </li>
            <li>
              <span className="footer-contact-icon">📍</span>
              <span>71/3 Henegama,<br />Harankahawa, Kandy</span>
            </li>
          </ul>
        </div>

        {/* Right - Quick Links */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-link-list">
            <li><button onClick={() => setPage('home')}>Home</button></li>
            <li><button onClick={() => setPage('about')}>About Buddy</button></li>
            <li><button onClick={() => setPage('favorites')}>Favourite Things</button></li>
            <li><button onClick={() => setPage('moments')}>Moments</button></li>
            <li><button onClick={() => setPage('gallery')}>Gallery</button></li>
            <li><button onClick={() => setPage('video')}>Video</button></li>
            <li><button onClick={() => setPage('contact')}>Contact Us</button></li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          Copyright © 2026 <b>Buddy</b>. All Rights Reserved.
        </p>
        
       <div className="footer-bottom-links">
  <a href="#privacy" onClick={(e) => { e.preventDefault(); setPage('privacy'); }}>Privacy & Policy</a>
  <a href="#terms" onClick={(e) => { e.preventDefault(); setPage('terms'); }}>Terms</a>
  <a href="#about" onClick={(e) => { e.preventDefault(); setPage('about'); }}>About Us</a>
  <a href="#faq" onClick={(e) => { e.preventDefault(); setPage('faq'); }}>FAQ</a>
</div>
      </div>
    </footer>
  );
}