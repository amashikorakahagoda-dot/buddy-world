import React from 'react';
import Footer from '../Footer';

export default function Favorites({ setPage }) {
  const favorites = [
    {
      title: "Sleep Lover",
      emoji: "😴",
      subtitle: "The Art of Doing Nothing",
      desc: "Buddy takes her beauty sleep very seriously. 18 hours a day, every day — no exceptions.",
      features: [
        "18 Hours Beauty Sleep",
        "Cozy Bed Access",
        "Sunbeam Napping",
        "Zero Interruptions",
        "Soft Blanket Included"
      ],
      note: '"Do not disturb!"',
      gradient: "linear-gradient(135deg, #fff1eb 0%, #fde6e0 100%)",
      accent: "#ff8a5c"
    },
    {
      title: "Boss Mode",
      emoji: "👑",
      subtitle: "Ruling the House 24/7",
      desc: "When Buddy is in Boss Mode, everyone listens. She knows what she wants and gets it every single time.",
      features: [
        "18 Hours Beauty Sleep",
        "Fresh Fish & Milk",
        "4 AM Door Opening",
        "Lizard Hunting Time",
        "Unlimited Cuddles",
        "Bunny Playdate Included",
        "Personal Human Servant"
      ],
      note: '"I rule this house!"',
      featured: true,
      gradient: "linear-gradient(135deg, #ff5b2e 0%, #ff8a5c 100%)",
      accent: "#ffffff"
    },
    {
      title: "Foodie",
      emoji: "🐟",
      subtitle: "Picky Eater Extraordinaire",
      desc: "Only the finest fish and warm milk for this little foodie. Nothing else will do.",
      features: [
        "Premium Cat Food",
        "Fresh Fish Daily",
        "Warm Milk Treats",
        "Midnight Snacks",
        "Picky Eater Approved"
      ],
      note: '"Fish and milk only!"',
      gradient: "linear-gradient(135deg, #fef7e0 0%, #fde6b8 100%)",
      accent: "#f7b731"
    }
  ];

  return (
    <div className="favorites-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Buddy's Favorites</h1>
          <p>Home • Favorites</p>
        </div>
      </div>

      {/* ===== SECTION 1: Favorites Cards ===== */}
      <section className="fav-new-section">
        <div className="fav-new-header">
          <span className="fav-new-badge">Buddy's Favorites</span>
          <h2>
            Buddy's Daily<br />
            Favourite Things
          </h2>
          <p>Everything the little boss loves, all in one place</p>
        </div>

        <div className="fav-new-grid">
          {favorites.map((fav, index) => (
            <div
              className={`fav-new-card ${fav.featured ? 'fav-new-featured' : ''}`}
              key={index}
              style={{ background: fav.gradient }}
            >
              <div className="fav-new-corner-emoji">{fav.emoji}</div>
              <div className="fav-new-number">0{index + 1}</div>

              <div className="fav-new-content">
                <span
                  className="fav-new-subtitle"
                  style={{ color: fav.featured ? '#ffe4d6' : fav.accent }}
                >
                  {fav.subtitle}
                </span>
                <h3 style={{ color: fav.featured ? '#ffffff' : '#050505' }}>
                  {fav.title}
                </h3>
                <p
                  className="fav-new-desc"
                  style={{ color: fav.featured ? '#fff0e8' : '#666' }}
                >
                  {fav.desc}
                </p>

                <ul className="fav-new-features">
                  {fav.features.map((f, i) => (
                    <li
                      key={i}
                      style={{ color: fav.featured ? '#ffffff' : '#444' }}
                    >
                      <span
                        className="fav-new-check"
                        style={{
                          background: fav.featured ? '#ffffff' : fav.accent,
                          color: fav.featured ? '#ff5b2e' : '#ffffff'
                        }}
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div
                  className="fav-new-note"
                  style={{
                    background: fav.featured ? '#ffffff' : 'rgba(255,255,255,0.6)',
                    color: '#ff5b2e'
                  }}
                >
                  {fav.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SECTION 2: Stats ===== */}
      <section className="fav-new-stats-section">
        <div className="fav-new-stats-header">
          <span className="fav-new-stats-badge">By The Numbers</span>
          <h2>Buddy's Favorites<br />in Numbers 📊</h2>
          <p>How the little boss spends her day</p>
        </div>

        <div className="fav-new-stats-grid">
          <div className="fav-new-stat fav-new-stat-1">
            <div className="fav-new-stat-icon">😴</div>
            <div className="fav-new-stat-number">18</div>
            <div className="fav-new-stat-label">Hours of Sleep</div>
          </div>
          <div className="fav-new-stat fav-new-stat-2">
            <div className="fav-new-stat-icon">🐟</div>
            <div className="fav-new-stat-number">3</div>
            <div className="fav-new-stat-label">Meals Per Day</div>
          </div>
          <div className="fav-new-stat fav-new-stat-3">
            <div className="fav-new-stat-icon">🐾</div>
            <div className="fav-new-stat-number">4</div>
            <div className="fav-new-stat-label">Garden Walks</div>
          </div>
          <div className="fav-new-stat fav-new-stat-4">
            <div className="fav-new-stat-icon">🐰</div>
            <div className="fav-new-stat-number">1</div>
            <div className="fav-new-stat-label">Best Friend</div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: CTA ===== */}
      <section className="fav-new-cta-section">
        <div className="fav-new-cta-card">
          <div className="fav-new-cta-paw">🐾</div>
          <h2>"I rule this house — and I love every minute of it."</h2>
          <p>— Buddy, The Boss 🐱</p>
          <div className="fav-new-cta-buttons">
            <button className="fav-new-cta-btn-primary" onClick={() => setPage('home')}>
              Back to Home
            </button>
            <button className="fav-new-cta-btn-secondary" onClick={() => setPage('gallery')}>
              See Photos
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}