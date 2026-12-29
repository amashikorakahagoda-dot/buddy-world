import React from 'react';
import Footer from '../Footer';

export default function Bunny({ setPage }) {
  const bunnyPhotos = [
    "/gallery/buddyb1.png",
    "/gallery/buddyb2.png",
    "/gallery/buddyb3.png",
    "/gallery/buddyb4.png",
    "/gallery/buddyb6.png",
    "/gallery/buddybaby.png"
  ];

  return (
    <div className="bunny-page">
      {/* ===== HERO ===== */}
      <div className="bunny-hero">
        <div className="bunny-hero-content">
          <span className="bunny-hero-badge">👶 Buddy's Baby</span>
          <h1>
            Meet <span>Bunny</span><br />
            Buddy's Little Baby
          </h1>
          <p>The cutest little baby in the house</p>
        </div>
      </div>

      {/* ===== ABOUT BUNNY ===== */}
      <section className="bunny-about-section">
        <div className="bunny-about-container">
          <div className="bunny-about-image">
            <img src="/gallery/buddybaby.png" alt="Bunny - Buddy's Baby" />
          </div>
          <div className="bunny-about-content">
            <span className="bunny-about-badge">About Bunny</span>
            <h2>Buddy's<br />Little Baby.</h2>
            <p>
              Bunny is Buddy's little baby. Buddy takes care of Bunny like a mother — 
              cuddles, plays, and sleeps next to her every single day. Wherever Buddy goes, 
              Bunny is right there in her arms. It's the sweetest bond in the house!
            </p>
            <div className="bunny-about-facts">
              <div className="bunny-fact">
                <span>👶</span>
                <div>
                  <h4>Buddy's Baby</h4>
                  <p>Buddy's little one</p>
                </div>
              </div>
              <div className="bunny-fact">
                <span>💕</span>
                <div>
                  <h4>Always Together</h4>
                  <p>Never leaves Buddy's side</p>
                </div>
              </div>
              <div className="bunny-fact">
                <span>😴</span>
                <div>
                  <h4>Nap Buddy</h4>
                  <p>Sleeps in Buddy's arms</p>
                </div>
              </div>
              <div className="bunny-fact">
                <span>🎾</span>
                <div>
                  <h4>Playtime</h4>
                  <p>Buddy's partner in crime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUNNY PHOTOS ===== */}
      <section className="bunny-gallery-section">
        <div className="bunny-gallery-header">
          <span className="bunny-gallery-badge">📸 Photos</span>
          <h2>Buddy & Bunny<br />Together 💕</h2>
          <p>The cutest duo in the house</p>
        </div>

        <div className="bunny-gallery-grid">
          {bunnyPhotos.map((img, i) => (
            <div className="bunny-gallery-item" key={i}>
              <img src={img} alt="Buddy & Bunny" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bunny-cta-section">
        <div className="bunny-cta-card">
          <div className="bunny-cta-paw">🐾</div>
          <h2>"Bunny isn't just a baby — she's Buddy's whole world."</h2>
          <p>— Buddy & Bunny 🐱👶</p>
          <div className="bunny-cta-buttons">
            <button className="bunny-cta-btn-primary" onClick={() => setPage('gallery')}>
              See More Photos
            </button>
            <button className="bunny-cta-btn-secondary" onClick={() => setPage('home')}>
              Back to Home
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}