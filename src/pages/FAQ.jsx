import React, { useState } from 'react';
import Footer from '../Footer';

export default function FAQ({ setPage }) {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: 'Who is Buddy?',
      a: 'Buddy is a fluffy white cat who rules our house! He loves sleeping 18 hours a day, chasing laser pointers, and demanding treats at 3 AM. This website is his personal page.'
    },
    {
      q: 'How can I contact Buddy\'s team?',
      a: 'You can use our Contact page to send us a message. Just fill in your name, email, and message — we usually reply within 24–48 hours.'
    },
    {
      q: 'How do I see the admin reply to my message?',
      a: 'Go to the Contact page and type the SAME email address you used before. Your messages and the admin reply will automatically appear below the form.'
    },
    {
      q: 'Where does my message go?',
      a: 'Your message is saved in your browser\'s local storage. The admin panel can view and reply to it. We do not share your data with anyone.'
    },
    {
      q: 'Can I upload photos or videos?',
      a: 'Currently, only the admin can upload media through the Admin Panel. If you have cute Buddy photos to share, send us a message and we\'ll add them!'
    },
    {
      q: 'Is my email address safe?',
      a: 'Yes! We only use your email to send the admin reply. It is never shared, sold, or used for marketing purposes.'
    },
    {
      q: 'How long does it take to get a reply?',
      a: 'We usually reply within 24–48 hours. Please don\'t send the same message multiple times — it slows us down.'
    },
    {
      q: 'Can I use Buddy\'s photos on my own website?',
      a: 'All content on Buddy\'s World belongs to us. Please contact us first if you want to use any photos or videos.'
    },
    {
      q: 'Why can\'t I see my reply?',
      a: 'Make sure you type the exact same email address you used when sending the message. Check for typos or spaces. If it still doesn\'t work, your browser may have cleared local storage.'
    },
    {
      q: 'Who made this website?',
      a: 'Buddy\'s World is a personal project made with love (and lots of cat treats). Built using React and styled with a warm, cozy theme matching Buddy\'s personality.'
    }
  ];

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="faq-page">
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Frequently Asked Questions</h1>
          <p>Home • FAQ</p>
        </div>
      </div>

      <section className="faq-section">
        <div className="faq-container">
          <span className="faq-badge">❓ Got Questions?</span>
          <h2>We've Got Answers</h2>
          <p className="faq-subtitle">
            Find answers to the most common questions about Buddy and this website.
          </p>

          <div className="faq-list">
            {faqs.map((item, i) => (
              <div
                className={`faq-item ${openIndex === i ? 'open' : ''}`}
                key={i}
              >
                <button className="faq-question" onClick={() => toggle(i)}>
                  <span className="faq-q-text">{item.q}</span>
                  <span className="faq-icon">{openIndex === i ? '−' : '+'}</span>
                </button>
                {openIndex === i && (
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-cta">
            <h3>Still have questions?</h3>
            <p>We're happy to help! Send us a message and we'll get back to you soon.</p>
            <button className="faq-cta-btn" onClick={() => setPage('contact')}>
              📨 Contact Us
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}