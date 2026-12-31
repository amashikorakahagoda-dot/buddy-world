import { useState, useEffect } from 'react';
import Footer from '../Footer';

export default function Contact({ setPage }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [myMessages, setMyMessages] = useState([]);
  const [showRules, setShowRules] = useState(false);

  // 🔍 Load messages by email
  const loadMyMessages = (email) => {
    if (!email || !email.includes('@')) {
      setMyMessages([]);
      return;
    }
    try {
      const all = JSON.parse(localStorage.getItem('buddy-messages') || '[]');
      const mine = all
        .filter((m) => m.email.toLowerCase() === email.toLowerCase())
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      setMyMessages(mine);
    } catch (e) {
      console.error(e);
      setMyMessages([]);
    }
  };

  // 📌 Load saved email when page loads
  useEffect(() => {
    const lastEmail = localStorage.getItem('buddy-last-email') || '';
    if (lastEmail) {
      setForm((f) => ({ ...f, email: lastEmail }));
      loadMyMessages(lastEmail);
    }
  }, []);

  // 📌 Auto-load when email is typed
  useEffect(() => {
    const email = form.email.trim();
    if (email.includes('@') && email.includes('.')) {
      localStorage.setItem('buddy-last-email', email);
      loadMyMessages(email);
    } else {
      setMyMessages([]);
    }
  }, [form.email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill all fields');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('buddy-messages') || '[]');
    const newMessage = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      message: form.message,
      date: new Date().toISOString(),
      read: false,
      reply: null,
      repliedAt: null
    };
    localStorage.setItem('buddy-messages', JSON.stringify([newMessage, ...saved]));
    localStorage.setItem('buddy-last-email', form.email);

    setSent(true);
    setForm({ name: '', email: form.email, message: '' });
    loadMyMessages(form.email);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="contact-page">
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Contact Us</h1>
          <p>Home • Contact</p>
        </div>
      </div>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <span className="contact-badge">📞 Get in Touch</span>
            <h2>We'd Love to<br />Hear From You.</h2>
            <p>Have a question about Buddy? Want to share a cute photo? Drop us a message!</p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>buddy@example.com</p>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon">📱</span>
                <div>
                  <h4>Phone</h4>
                  <p>+94 77 123 4567</p>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>Buddy World, Sri Lanka</p>
                </div>
              </div>
            </div>

            {/* ===== 📋 RULES + INSTRUCTIONS (ENGLISH) ===== */}
            <div className="contact-rules-box">
              <button
                className="contact-rules-toggle"
                onClick={() => setShowRules(!showRules)}
              >
                📋 How to Get a Reply — Read Before Sending
                <span className="contact-rules-arrow">
                  {showRules ? '▲' : '▼'}
                </span>
              </button>

              {showRules && (
                <div className="contact-rules-content">
                  <div className="contact-rule-item">
                    <span className="contact-rule-icon">📧</span>
                    <div>
                      <h4>Reply Comes to Your Email</h4>
                      <p>
                        Admin replies are sent to the <b>email address you enter</b>.
                        Use a valid email you check regularly.
                      </p>
                    </div>
                  </div>

                  <div className="contact-rule-item">
                    <span className="contact-rule-icon">🔍</span>
                    <div>
                      <h4>To See Your Reply on This Page</h4>
                      <p>
                        Type the <b>same email</b> in the Email field above.
                        Your messages + admin replies will appear below the form.
                      </p>
                    </div>
                  </div>

                  <div className="contact-rule-item">
                    <span className="contact-rule-icon">⏳</span>
                    <div>
                      <h4>Replies Take Time</h4>
                      <p>
                        We usually reply within <b>24–48 hours</b>. Please don't
                        send the same message multiple times.
                      </p>
                    </div>
                  </div>

                  <div className="contact-rule-item">
                    <span className="contact-rule-icon">⚠️</span>
                    <div>
                      <h4>Rules</h4>
                      <ul>
                        <li>✅ Use a <b>real email</b> — replies go there</li>
                        <li>✅ One message per topic — no spam</li>
                        <li>❌ No abusive / offensive messages</li>
                        <li>❌ No personal data (passwords, ID numbers)</li>
                        <li>❌ No links or advertisements</li>
                      </ul>
                    </div>
                  </div>

                  <div className="contact-rule-item">
                    <span className="contact-rule-icon">🔒</span>
                    <div>
                      <h4>Privacy</h4>
                      <p>
                        Your email is only used to send the admin reply.
                        It is <b>not shared</b> with anyone else.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send a Message</h3>

              <div className="contact-field">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Your name..."
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="contact-field">
                <label>Email <span className="contact-field-hint">(reply goes here)</span></label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <small className="contact-field-note">
                  📧 Use a valid email — admin reply will be sent to this address.
                </small>
              </div>

              <div className="contact-field">
                <label>Message</label>
                <textarea
                  rows="4"
                  placeholder="Your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                📨 Send Message
              </button>

              {sent && (
                <div className="contact-success">
                  ✅ Message sent! Type your email above to see replies.
                </div>
              )}
            </form>

            {/* 💬 My Messages + Replies */}
            {myMessages.length > 0 && (
              <div className="contact-my-messages">
                <h3>💬 Your Messages ({myMessages.length})</h3>
                <p className="contact-my-messages-note">
                  Messages sent from <b>{form.email}</b>
                </p>
                {myMessages.map((m) => (
                  <div className="contact-my-message" key={m.id}>
                    <div className="contact-my-message-head">
                      <span>{new Date(m.date).toLocaleString()}</span>
                      {m.reply ? (
                        <span className="contact-replied-badge">✅ Replied</span>
                      ) : (
                        <span className="contact-pending-badge">⏳ Pending</span>
                      )}
                    </div>
                    <p className="contact-my-message-text">{m.message}</p>
                    {m.reply && (
                      <div className="contact-admin-reply">
                        <strong>🐾 Buddy Team:</strong>
                        <p>{m.reply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* 💬 Empty state */}
            {form.email.includes('@') && myMessages.length === 0 && (
              <div className="contact-no-messages">
                <p>📭 No messages found for <b>{form.email}</b></p>
                <small>Send a message above and admin will reply here.</small>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}