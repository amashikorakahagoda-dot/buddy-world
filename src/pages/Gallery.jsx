import React, { useState } from 'react';
import Footer from '../Footer';

export default function Gallery({ setPage }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const photos = [
    // ===== BUDDY SOLO =====
    { img: "/gallery/1.jpeg", category: "Buddy" },
    { img: "/gallery/2.jpeg", category: "Buddy" },
    { img: "/gallery/3.jpeg", category: "Buddy" },
    { img: "/gallery/4.jpeg", category: "Buddy" },
    { img: "/gallery/5.jpeg", category: "Buddy" },
    { img: "/gallery/6.jpeg", category: "Buddy" },
    { img: "/gallery/7.jpeg", category: "Buddy" },
    { img: "/gallery/8.jpeg", category: "Buddy" },
    { img: "/gallery/9.jpeg", category: "Buddy" },
    { img: "/gallery/10.jpeg", category: "Buddy" },
    { img: "/gallery/11.jpeg", category: "Buddy" },
    { img: "/gallery/12.jpeg", category: "Buddy" },

    // ===== BUDDY & BABY =====
    { img: "/gallery/buddyb1.png", category: "Buddy & Bunny" },
    { img: "/gallery/buddyb2.png", category: "Buddy & Bunny" },
    { img: "/gallery/buddyb3.png", category: "Buddy & Bunny" },
    { img: "/gallery/buddyb4.png", category: "Buddy & Bunny" },
    { img: "/gallery/buddyb6.png", category: "Buddy & Bunny" },
    { img: "/gallery/buddybaby.png", category: "Buddy & Bunny" },

    // ===== SLEEPY (All එකට එන්නේ නෑ) =====
    { img: "/gallery/sle1.png", category: "Sleepy" },
    { img: "/gallery/sle2.png", category: "Sleepy" },
    { img: "/gallery/sle3.png", category: "Sleepy" },
    { img: "/gallery/sle4.png", category: "Sleepy" },
    { img: "/gallery/sle5.png", category: "Sleepy" },
    { img: "/gallery/sle6.png", category: "Sleepy" }
  ];

  // 🔥 All එකට Sleepy photos එන්නේ නෑ
  const filteredPhotos = activeTab === 'all'
    ? photos.filter(p => p.category !== 'Sleepy')
    : photos.filter(p => p.category === activeTab);

  const buddyCount = photos.filter(p => p.category === 'Buddy').length;
  const duoCount = photos.filter(p => p.category === 'Buddy & Babyy').length;
  const sleepyCount = photos.filter(p => p.category === 'Sleepy').length;

  const goNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const goPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const selectedPhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <div className="gallery-page">
      {/* ===== HERO WITH AUTO-PLAY VIDEO ===== */}
<div className="gallery-hero-video">
  <video
    className="gallery-hero-video-bg"
    autoPlay
    loop
    muted
    playsInline
    poster="/gallery/7.jpeg"
  >
    <source src="/gallery/buddy-video.mp4" type="video/mp4" />
  </video>

  <div className="gallery-hero-video-overlay"></div>

  <div className="gallery-hero-video-content">
    <div className="gallery-hero-paw-1">🐾</div>
    <div className="gallery-hero-paw-2">🐾</div>
    <span className="gallery-hero-badge">📸 Photo Gallery</span>
    <h1>
      Buddy & Bunny's<br />
      <span className="gallery-hero-highlight">Cutest Moments</span>
    </h1>
    <p>Click any photo to see it full size</p>
    <div className="gallery-hero-stats">
      <div className="gallery-hero-stat">
        <span className="gallery-hero-stat-number">{buddyCount + duoCount}</span>
        <span className="gallery-hero-stat-label">Total Photos</span>
      </div>
      <div className="gallery-hero-stat-divider"></div>
      <div className="gallery-hero-stat">
        <span className="gallery-hero-stat-number">{buddyCount}</span>
        <span className="gallery-hero-stat-label">Buddy Solo</span>
      </div>
      <div className="gallery-hero-stat-divider"></div>
      <div className="gallery-hero-stat">
        <span className="gallery-hero-stat-number">{duoCount}</span>
        <span className="gallery-hero-stat-label">Buddy & Bunny</span>
      </div>
    </div>
  </div>
</div>
      {/* ===== GALLERY SECTION ===== */}
      <section className="gallery-new-section">
        {/* Tabs */}
        <div className="gallery-tabs">
          <button
            className={`gallery-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => { setActiveTab('all'); setSelectedIndex(null); }}
          >
            ✨ All Photos
          </button>
          <button
            className={`gallery-tab ${activeTab === 'Buddy' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Buddy'); setSelectedIndex(null); }}
          >
            🐱 Buddy
          </button>
          <button
            className={`gallery-tab ${activeTab === 'Buddy & Baby' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Buddy & Bunny'); setSelectedIndex(null); }}
          >
            🐰 Buddy & Baby
          </button>
          <button
            className={`gallery-tab ${activeTab === 'Sleepy' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Sleepy'); setSelectedIndex(null); }}
          >
            😴 Sleepy
          </button>
        </div>

        {/* Clean Image Grid */}
        <div className="gallery-clean-grid">
          {filteredPhotos.map((photo, i) => (
            <div
              className="gallery-clean-item"
              key={i}
              onClick={() => setSelectedIndex(i)}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <img src={photo.img} alt="Buddy" className="gallery-clean-img" />
              <div className="gallery-clean-hover">
                <span className="gallery-clean-zoom">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      {selectedPhoto && (
        <div className="gallery-lightbox" onClick={() => setSelectedIndex(null)}>
          <div className="gallery-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="gallery-lightbox-close" 
              onClick={() => setSelectedIndex(null)}
            >
              ✕
            </button>

            <button className="gallery-lightbox-arrow gallery-lightbox-prev" onClick={goPrev}>
              ‹
            </button>
            <button className="gallery-lightbox-arrow gallery-lightbox-next" onClick={goNext}>
              ›
            </button>

            <img 
              src={selectedPhoto.img} 
              alt="Buddy" 
              className="gallery-lightbox-img" 
            />
          </div>
        </div>
      )}

      <Footer setPage={setPage} />
    </div>
  );
}