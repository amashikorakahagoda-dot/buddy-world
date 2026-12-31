import React from 'react';
import Footer from '../Footer';

export default function Privacy({ setPage }) {
  return (
    <div className="legal-page">
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Privacy Policy</h1>
          <p>Home • Privacy Policy</p>
        </div>
      </div>

      <section className="legal-section">
        <div className="legal-container">
          <span className="legal-badge">🔒 Your Privacy Matters</span>
          <h2>Privacy Policy</h2>
          <p className="legal-updated">Last updated: January 2026</p>

          <div className="legal-card">
            <h3>1. Information We Collect</h3>
            <p>
              When you use our Contact form, we collect the <b>name</b>, <b>email address</b>,
              and <b>message</b> you provide. This information is stored securely in your
              browser's local storage and is only used to reply to your message.
            </p>

            <h3>2. How We Use Your Information</h3>
            <ul>
              <li>To respond to your questions, feedback, or inquiries.</li>
              <li>To improve the content and experience of Buddy's World.</li>
              <li>We <b>never</b> sell, rent, or share your personal data with third parties.</li>
            </ul>

            <h3>3. Data Storage</h3>
            <p>
              All messages and replies are stored locally in your browser. We do not use
              external databases or tracking tools. Clearing your browser data will remove
              your saved messages.
            </p>

            <h3>4. Cookies</h3>
            <p>
              Buddy's World does not use tracking cookies. We only use local storage to
              remember your preferences and messages for a better experience.
            </p>

            <h3>5. Third-Party Services</h3>
            <p>
              Media uploaded through the Admin Panel (photos/videos) is hosted on Cloudinary.
              Please refer to Cloudinary's privacy policy for how they handle media files.
            </p>

            <h3>6. Your Rights</h3>
            <ul>
              <li>You can request deletion of your messages at any time.</li>
              <li>You can choose not to provide personal information.</li>
              <li>You can contact us for any privacy-related concerns.</li>
            </ul>

            <h3>7. Contact Us</h3>
            <p>
              If you have any questions about this Privacy Policy, please reach out via our{' '}
              <button className="legal-link-btn" onClick={() => setPage('contact')}>
                Contact Page
              </button>{' '}
              or email us at <b>buddy@meow.com</b>.
            </p>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}