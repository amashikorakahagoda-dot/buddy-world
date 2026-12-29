import React from 'react';
import Footer from '../Footer';

export default function Moments({ setPage }) {
  const moments = [
    {
      title: "The 18-Hour Beauty Sleep Champion.",
      desc: "Buddy loves her naps more than anything. She finds the coziest spots in the house and sleeps like a little angel—until 4 AM!",
      img: "/mome.jpeg",
      meta: "Moment 01 • Sleepy Time",
      tag: "😴 Sleep",
      color: "pink"
    },
    {
      title: "The Famous 4 AM Door Jump.",
      desc: "Every night at 4 AM, Buddy jumps on the locked door and meows until someone opens it. Then she waits for her food bowl to be checked!",
      img: "/mome1.jpeg",
      meta: "Moment 02 • Midnight Fun",
      tag: "🌙 Midnight",
      color: "cream"
    },
    {
      title: "Buddy & Bunny: The Cutest Duo.",
      desc: "Buddy's best little friend is Bunny. They spend their days together, playing and cuddling—it's the sweetest friendship in the house!",
      img: "/mome3.jpeg",
      meta: "Moment 03 • Best Friends",
      tag: "🐰 Besties",
      color: "blue"
    }
  ];

  const highlights = [
    { emoji: "😴", number: "18", label: "Hours of Sleep", color: "pink" },
    { emoji: "⏰", number: "4 AM", label: "Daily Wake Up", color: "cream" },
    { emoji: "🐾", number: "100+", label: "Cute Moments", color: "blue" },
    { emoji: "🐰", number: "1", label: "Best Friend Bunny", color: "green" }
  ];

  const funFacts = [
    { emoji: "🐟", title: "Fish & Milk Only", desc: "Buddy is a picky eater — only fish and warm milk for this boss.", bg: "#fff1eb" },
    { emoji: "🤫", title: "Quiet & Cuddly", desc: "She never screams or makes a fuss. Just pure, fluffy love.", bg: "#eef7ff" },
    { emoji: "🌳", title: "Garden Explorer", desc: "4 walks a day around the garden — her favorite adventure.", bg: "#fef7e0" },
    { emoji: "👑", title: "The Real Boss", desc: "She knows what she wants and gets it every single time.", bg: "#ffe8dc" },
    { emoji: "💤", title: "Professional Sleeper", desc: "Any cozy spot becomes her personal bed. 18 hours a day!", bg: "#f3eefe" },
    { emoji: "🐰", title: "Bunny's Bestie", desc: "Her little partner in crime — always by her side.", bg: "#eafaf1" }
  ];

  return (
    <div className="moments-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>Buddy's Moments</h1>
          <p>Home • Moments</p>
        </div>
      </div>

      {/* ===== SECTION 1: Moments Cards ===== */}
      <section className="moments-new-section">
        <div className="moments-new-header">
          <span className="moments-new-badge">Buddy's Story</span>
          <h2>
            The Little Moments<br />
            That Make Buddy 🐱
          </h2>
          <p>Every day with Buddy is a new adventure — here are her favorite memories</p>
        </div>

        <div className="moments-new-grid">
          {moments.map((m, i) => (
            <div className={`moment-new-card moment-new-${m.color}`} key={i}>
              <div className="moment-new-img-wrapper">
                <img src={m.img} alt={m.title} className="moment-new-img" />
                <span className="moment-new-tag">{m.tag}</span>
                <span className="moment-new-number">0{i + 1}</span>
              </div>
              <div className="moment-new-content">
                <div className="moment-new-meta">{m.meta}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <div className="moment-new-footer">
                  <span className="moment-new-paw">🐾</span>
                  <span>Buddy's Memory</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SECTION 2: Buddy's Mood Board (NEW) ===== */}
<section className="moments-mood-section">
  <div className="moments-mood-header">
    <span className="moments-mood-badge">Mood Board</span>
    <h2>Buddy's Moods 🎭</h2>
    <p>From sleepy to bossy — every mood of the fluffy little boss</p>
  </div>

  <div className="moments-mood-grid">
    {[
      { emoji: "😴", title: "Sleepy", desc: "18 hours a day, every day", bg: "linear-gradient(135deg, #fff1eb, #fde6e0)" },
      { emoji: "👑", title: "Bossy", desc: "Ruling the house like a queen", bg: "linear-gradient(135deg, #ffe8dc, #ffd6c2)" },
      { emoji: "🐟", title: "Hungry", desc: "Fish and milk — nothing else", bg: "linear-gradient(135deg, #fef7e0, #fde6b8)" },
      { emoji: "😊", title: "Cuddly", desc: "Quiet, soft, and full of love", bg: "linear-gradient(135deg, #eef7ff, #d6ecff)" },
      { emoji: "🌙", title: "Midnight", desc: "4 AM door jumping expert", bg: "linear-gradient(135deg, #e8eaf6, #c5cae9)" },
      { emoji: "🐰", title: "Playful", desc: "Bunny is always by her side", bg: "linear-gradient(135deg, #eafaf1, #d1f2e0)" }
    ].map((mood, i) => (
      <div
        className="moment-mood-card"
        key={i}
        style={{ background: mood.bg }}
      >
        <div className="moment-mood-emoji">{mood.emoji}</div>
        <h3>{mood.title}</h3>
        <p>{mood.desc}</p>
        <div className="moment-mood-paw">🐾</div>
      </div>
    ))}
  </div>
</section>

      {/* ===== SECTION 3: Fun Facts ===== */}
      <section className="moments-funfacts-section">
        <div className="moments-funfacts-header">
          <span className="moments-funfacts-badge">Fun Facts</span>
          <h2>Things You Didn't Know<br />About Buddy 💡</h2>
          <p>Little secrets about the fluffy boss</p>
        </div>

        <div className="moments-funfacts-grid">
          {funFacts.map((f, i) => (
            <div
              className="moment-funfact-card"
              key={i}
              style={{ background: f.bg }}
            >
              <div className="moment-funfact-emoji">{f.emoji}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <div className="moment-funfact-paw">🐾</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SECTION 4: CTA ===== */}
      <section className="moments-cta-section">
        <div className="moments-cta-card">
          <div className="moments-cta-paw">🐾</div>
          <h2>"Every moment with Buddy is a memory worth keeping."</h2>
          <p>— Buddy's Humans 🐱</p>
          <div className="moments-cta-buttons">
            <button className="moments-cta-btn-primary" onClick={() => setPage('home')}>
              Back to Home
            </button>
            <button className="moments-cta-btn-secondary" onClick={() => setPage('gallery')}>
              See More Photos
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}