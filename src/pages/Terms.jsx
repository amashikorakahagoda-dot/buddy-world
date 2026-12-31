import React from 'react';
import Footer from '../Footer';

export default function Terms({ setPage }) {
  return (
    <div className="legal-page">
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Terms & Conditions</h1>
          <p>Home • Terms & Conditions</p>
        </div>
      </div>

      <section className="legal-section">
        <div className="legal-container">
          <span className="legal-badge">📜 Please Read Carefully</span>
          <h2>Terms & Conditions</h2>
          <p className="legal-updated">Last updated: January 2026</p>

          <div className="legal-card">
            <h3>1. Acceptance of Terms</h3>
            <p>
              By accessing and using <b>Buddy's World</b>, you agree to follow these Terms
              & Conditions. If you do not agree, please do not use this website.
            </p>

            <h3>2. Use of the Website</h3>
            <ul>
              <li>This website is a personal fan page dedicated to Buddy the cat.</li>
              <li>You may browse, share, and enjoy the content for personal use.</li>
              <li>You must not use this site for any illegal or harmful purpose.</li>
            </ul>

            <h3>3. Contact Form Rules</h3>
            <ul>
              <li>Use a valid email address — admin replies are sent there.</li>
              <li>One message per topic — no spam or repeated messages.</li>
              <li>No abusive, offensive, or threatening language.</li>
              <li>No personal data (passwords, ID numbers, bank details).</li>
              <li>No links or advertisements.</li>
            </ul>

            <h3>4. Intellectual Property</h3>
            <p>
              All photos, videos, text, and design elements on this website belong to
              Buddy's World unless otherwise stated. You may not copy or redistribute
              content without permission.
            </p>

            <h3>5. User Content</h3>
            <p>
              Any messages or media you submit through our Contact form must be your own
              original content. We reserve the right to remove any content that violates
              these terms.
            </p>

            <h3>6. Limitation of Liability</h3>
            <p>
              Buddy's World is provided "as is" without warranties of any kind. We are not
              responsible for any damages resulting from the use of this website.
            </p>

            <h3>7. Changes to Terms</h3>
            <p>
              We may update these Terms & Conditions at any time. Continued use of the
              website means you accept any changes.
            </p>

            <h3>8. Contact</h3>
            <p>
              For questions about these Terms, please visit our{' '}
              <button className="legal-link-btn" onClick={() => setPage('contact')}>
                Contact Page
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}