import React, { useState, useEffect } from 'react';
import Footer from '../Footer';

export default function Gallery({ setPage }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [uploadedVideos, setUploadedVideos] = useState([]);

  // ✅ Admin එකෙන් upload කරන photos + videos load කරන්න
  useEffect(() => {
    try {
      const savedPhotos = JSON.parse(localStorage.getItem('buddy-photos') || '[]');
      const savedVideos = JSON.parse(localStorage.getItem('buddy-videos') || '[]');

      setUploadedPhotos(
        savedPhotos.map((p) => ({
          img: p.url || p.imageUrl,
          category: p.category || 'Buddy',
          type: 'image'
        }))
      );

      setUploadedVideos(
        savedVideos.map((v) => ({
          img: v.url || v.imageUrl,
          category: v.category || 'Buddy',
          type: 'video'
        }))
      );
    } catch (e) {
      console.error('Failed to load uploaded media:', e);
    }
  }, []);

  // ✅ Base photos (static)
  const basePhotos = [
    // ===== BUDDY SOLO =====
    { img: "/gallery/1.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/2.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/3.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/4.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/5.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/6.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/7.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/8.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/9.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/10.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/11.jpeg", category: "Buddy", type: "image" },
    { img: "/gallery/12.jpeg", category: "Buddy", type: "image" },

    // ===== BUDDY & BUNNY =====
    { img: "/gallery/buddyb1.png", category: "Buddy & Bunny", type: "image" },
    { img: "/gallery/buddyb2.png", category: "Buddy & Bunny", type: "image" },
    { img: "/gallery/buddyb3.png", category: "Buddy & Bunny", type: "image" },
    { img: "/gallery/buddyb4.png", category: "Buddy & Bunny", type: "image" },
    { img: "/gallery/buddyb6.png", category: "Buddy & Bunny", type: "image" },
    { img: "/gallery/buddybaby.png", category: "Buddy & Bunny", type: "image" },

    // ===== SLEEPY =====
    { img: "/gallery/sle1.png", category: "Sleepy", type: "image" },
    { img: "/gallery/sle2.png", category: "Sleepy", type: "image" },
    { img: "/gallery/sle3.png", category: "Sleepy", type: "image" },
    { img: "/gallery/sle4.png", category: "Sleepy", type: "image" },
    { img: "/gallery/sle5.png", category: "Sleepy", type: "image" },
    { img: "/gallery/sle6.png", category: "Sleepy", type: "image" }
  ];

  // ✅ Uploaded photos + videos + base photos
  const photos = [...uploadedPhotos, ...uploadedVideos, ...basePhotos];

  // ✅ Filter
  const filteredPhotos = activeTab === 'all'
    ? photos.filter((p) => p.category !== 'Sleepy')
    : photos.filter((p) => p.category === activeTab);

  // ✅ Counts
  const buddyCount = photos.filter((p) => p.category === 'Buddy').length;
  const duoCount = photos.filter((p) => p.category === 'Buddy & Bunny').length;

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
            className={`gallery-tab ${activeTab === 'Buddy & Bunny' ? 'active' : ''}`}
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

        {/* Grid */}
        <div className="gallery-clean-grid">
          {filteredPhotos.map((photo, i) => (
            <div
              className="gallery-clean-item"
              key={i}
              onClick={() => setSelectedIndex(i)}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {photo.type === 'video' ? (
                <video
                  src={photo.img}
                  className="gallery-clean-img"
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img src={photo.img} alt="Buddy" className="gallery-clean-img" />
              )}
              <div className="gallery-clean-hover">
                <span className="gallery-clean-zoom">
                  {photo.type === 'video' ? '▶️' : '🔍'}
                </span>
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

            {selectedPhoto.type === 'video' ? (
              <video
                src={selectedPhoto.img}
                className="gallery-lightbox-img"
                controls
                autoPlay
              />
            ) : (
              <img
                src={selectedPhoto.img}
                alt="Buddy"
                className="gallery-lightbox-img"
              />
            )}
          </div>
        </div>
      )}

      <Footer setPage={setPage} />
    </div>
  );
}