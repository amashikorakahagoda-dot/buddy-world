import React from 'react';
import Footer from '../Footer';

export default function About({ setPage }) {
  return (
    <div className="about-page">
      {/* Hero Banner */}
      <div className="page-hero">
        <div className="page-hero-overlay">
          <h1>About Buddy</h1>
          <p>Home • About</p>
        </div>
      </div>

      {/* About Content */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-image-wrapper">
            <div className="about-bg-shape"></div>
            <div className="about-info-card">
              <div className="about-info-icon">🐱</div>
              <h3>How To Live With Buddy.</h3>
              <p>
                Pamper Buddy with 18 hours of sleep, endless treats, and a cozy bed. 
                She ensures you look and feel your best... by doing absolutely nothing.
              </p>
            </div>
            <img src="/image.png" alt="Buddy the Cat" className="about-pet-image" />
          </div>

          <div className="about-content">
            <div className="about-badge">About Buddy</div>
            <h2>
              The Real Boss of<br />
              This House.
            </h2>
            <p>
              Meet Buddy, a fluffy little white furball who looks like a ball of cotton candy. 
              She is a professional foodie who loves cat food, but when it comes to her meals, 
              she only eats fish and drinks milk! She loves her naps, chasing little creatures 
              whenever she feels like it, and spending time with her best little friend Bunny. 
              Buddy is a picky eater who never screams or makes a fuss—she's just a quiet, 
              cuddly little boss who knows exactly what she wants and gets it every single time!
            </p>
            <div className="about-buttons">
              <button className="btn about-discover-btn" onClick={() => setPage('home')}>
                Back to Home
              </button>
              <button className="about-watch-btn" onClick={() => setPage('gallery')}>
                <span className="watch-icon">▶</span>
                See Photos
              </button>
            </div>
          </div>
        </div>
      </section>
{/* ===== NEW SECTION 1: Buddy's Personality (with photo) ===== */}
<section className="buddy-personality-section">
  <div className="personality-container">
    <div className="personality-image-wrapper">
      <div className="personality-bg-shape"></div>
      <img src="/fluffy.jpeg" alt="Buddy the Cat" className="personality-img" />
      <div className="personality-float-badge">
        <span className="float-badge-icon">🐱</span>
        <div>
          <h4>Buddy</h4>
          <p>The Boss</p>
        </div>
      </div>
    </div>

    <div className="personality-content">
      <span className="section-tag">Personality</span>
      <h2>More Than Just a<br />Fluffy Face.</h2>
      <p>
        Buddy isn't your average cat — she's a quiet, cuddly little boss with a big personality. 
        She knows exactly what she wants, and she gets it every single time. No screaming, no fuss — 
        just pure, fluffy confidence.
      </p>

      <div className="personality-traits">
        <div className="trait-item">
          <span className="trait-icon">🐟</span>
          <div>
            <h4>Picky Eater</h4>
            <p>Only fish and milk — nothing else will do.</p>
          </div>
        </div>
        <div className="trait-item">
          <span className="trait-icon">😴</span>
          <div>
            <h4>Professional Sleeper</h4>
            <p>18 hours of naps is a full-time job.</p>
          </div>
        </div>
        <div className="trait-item">
          <span className="trait-icon">🐰</span>
          <div>
            <h4>Best Friend Bunny</h4>
            <p>Her little partner in crime, always by her side.</p>
          </div>
        </div>
        <div className="trait-item">
          <span className="trait-icon">🤫</span>
          <div>
            <h4>Quiet & Cuddly</h4>
            <p>Never makes a fuss — just pure love.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  {/* ===== NEW SECTION 2: Buddy's Daily Routine ===== */}
<section className="buddy-routine-section">
  <div className="routine-container">
    <div className="routine-content">
      <span className="section-tag">Daily Routine</span>
      <h2>A Day in Buddy's Life</h2>
      <p>Every 4 hours, the little boss follows her perfect schedule.</p>
      <div className="routine-timeline">
        <div className="routine-item">
          <span className="routine-time">4:00 AM</span>
          <div className="routine-card routine-card-pink">
            <div className="routine-visual routine-visual-photo">
             <img 
  src="https://i.ibb.co/DH6BrkYr/Gemini-Generated-Image-8.jpg" 
  alt="Buddy eating breakfast" 
  className="routine-photo"
/>
              <span className="routine-small-emoji">🐟</span>
            </div>
            <div className="routine-info">
              <h4>Wake Up & Breakfast</h4>
              <p>Wakes up early, gets her fish and milk — cat food with milk.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">8:00 AM</span>
          <div className="routine-card routine-card-cream">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/NgPm4MG9/Gemini-Generated-Image-9.jpg" 
                alt="Buddy walking in the garden" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">🌳</span>
            </div>
            <div className="routine-info">
              <h4>Morning Walk & Nap</h4>
              <p>Goes out for a walk around the garden, then stops to nap.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">12:00 PM</span>
          <div className="routine-card routine-card-blue">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/cXZf7drQ/Gemini-Generated-Image-10.jpg"
                alt="Buddy napping" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">😴</span>
            </div>
            <div className="routine-info">
              <h4>Lunch & Nap</h4>
              <p>Wakes up, has her meal, then goes back to sleep.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">4:00 PM</span>
          <div className="routine-card routine-card-cream">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/YB9h2Kq7/Gemini-Generated-Image-11.jpg"
                alt="Buddy evening walk" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">🌿</span>
            </div>
            <div className="routine-info">
              <h4>Evening Walk</h4>
              <p>Goes out for a walk around the garden again.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">6:00 PM</span>
          <div className="routine-card routine-card-pink">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/Ps2FKTWF/Gemini-Generated-Image-12.jpg" 
                alt="Buddy eating dinner" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">🍽️</span>
            </div>
            <div className="routine-info">
              <h4>Dinner & Nap</h4>
              <p>Eats her fish and milk, then takes a nap.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">7:00 PM</span>
          <div className="routine-card routine-card-purple">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/chbZk2zB/Gemini-Generated-Image-13.jpg" 
                alt="Buddy night walk" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">🌙</span>
            </div>
            <div className="routine-info">
              <h4>Evening Walk</h4>
              <p>Another walk around the garden before night falls.</p>
            </div>
          </div>
        </div>
        <div className="routine-item">
          <span className="routine-time">8:00 PM</span>
          <div className="routine-card routine-card-night">
            <div className="routine-visual routine-visual-photo">
              <img 
                src="https://i.ibb.co/NnYK7c9k/Gemini-Generated-Image-14.jpg" 
                alt="Buddy sleeping" 
                className="routine-photo"
              />
              <span className="routine-small-emoji">⭐</span>
            </div>
            <div className="routine-info">
              <h4 style={{ color: '#050505' }}>Night Sleep</h4>
             <p style={{ color: '#808080' }}>Dreaming of fish and endless naps until 4 AM.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

     {/* ===== SECTION 3: Quick Facts ===== */}
<section className="buddy-facts-section">
  {/* Hidden Meow Audio */}
  <audio id="meow-audio" preload="auto">
    <source src="https://www.soundjay.com/misc/sounds/cat-meow-1.mp3" type="audio/mpeg" />
  </audio>

  <div className="section-header-center">
    <span className="section-tag">Quick Facts</span>
    <h2>
      Everything About{' '}
      <span
        className="buddy-name-dance"
        onClick={() => {
          const audio = document.getElementById('meow-audio');
          const nameEl = document.querySelector('.buddy-name-dance');
          if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
          }
          if (nameEl) {
            nameEl.classList.add('dancing');
            setTimeout(() => nameEl.classList.remove('dancing'), 1500);
          }
        }}
      >
        Buddy 🐱
      </span>
    </h2>
    <p>A few fun facts about the fluffy little boss</p>
  </div>

  <div className="facts-grid">
    <div className="fact-card fact-card-1">
      <div className="fact-label">Name</div>
      <div className="fact-value">Buddy</div>
    </div>
    <div className="fact-card fact-card-2">
      <div className="fact-label">Appearance</div>
      <div className="fact-value">Fluffy White Furball</div>
    </div>
    <div className="fact-card fact-card-3">
      <div className="fact-label">Favorite Food</div>
      <div className="fact-value">Fish & Milk</div>
    </div>
    <div className="fact-card fact-card-4">
      <div className="fact-label">Best Friend</div>
      <div className="fact-value">Bunny</div>
    </div>
    <div className="fact-card fact-card-5">
      <div className="fact-label">Personality</div>
      <div className="fact-value">Quiet & Cuddly Boss</div>
    </div>
    <div className="fact-card fact-card-6">
      <div className="fact-label">Hobby</div>
      <div className="fact-value">Napping & Chasing Creatures</div>
    </div>
    <div className="fact-card fact-card-7">
      <div className="fact-label">Eating Style</div>
      <div className="fact-value">Picky Eater</div>
    </div>
    <div className="fact-card fact-card-8">
      <div className="fact-label">Mood</div>
      <div className="fact-value">Gets What She Wants</div>
    </div>
  </div>
</section>

      <Footer setPage={setPage} />
    </div>
  );
}