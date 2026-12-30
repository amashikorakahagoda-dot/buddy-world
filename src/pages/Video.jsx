import React, { useState } from 'react';
import Footer from '../Footer';

export default function Video({ setPage }) {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = [
    {
      title: "Buddy on the Tree",
      desc: "Buddy climbing and swinging on the tree — the little boss loves it! 🌳",
      thumb: "/gallery/6.jpeg",
      src: "https://res.cloudinary.com/sbmawd4i/video/upload/v1798599498/WhatsApp_Video_2026-12-29_at_16.03.47.mp4",
      tag: "🌳 Tree Climbing"
    },
     {
      title: "Buddy Swinging on Branches",
      desc: "Watch Buddy play on the tree branches — so cute! 🐱",
      thumb: "/gallery/7.jpeg",
      src: "https://res.cloudinary.com/sbmawd4i/video/upload/v1798599190/WhatsApp_Video_2026-12-29_at_16.03.47_1.mp4",
      tag: "🌿 Swinging"
    },
    {
      title: "Nap Time",
      desc: "18 hours of beauty sleep",
      thumb: "/gallery/10.jpeg",
      src: "https://res.cloudinary.com/sbmawd4i/video/upload/v1798599557/WhatsApp_Video_2026-12-28_at_20.41.33.mp4",
      tag: "😴 Sleepy"
    },
    {
      title: "Buddy's Best Moments",
      desc: "A collection of Buddy's cutest photos — made with love 🐱",
      thumb: "/gallery/12.jpeg",
      src: "https://res.cloudinary.com/sbmawd4i/video/upload/v1798599628/WhatsApp_Video_2026-12-28_at_20.42.11.mp4",
      tag: "📸 Photo Slideshow"
    },
    
  ];

  return (
    <div className="video-page">
      {/* ===== VIDEO HERO ===== */}
      <div className="video-hero">
        <div className="video-hero-content">
          <span className="video-hero-badge">🎬 Video Gallery</span>
          <h1>
            Buddy's<br />
            <span>Cutest Videos</span>
          </h1>
          <p>Watch the little boss in action</p>
        </div>
      </div>

      {/* ===== VIDEO SECTION ===== */}
      <section className="video-section">
        <div className="video-grid">
          {videos.map((v, i) => (
            <div
              className="video-card"
              key={i}
              onClick={() => setSelectedVideo(v)}
            >
              <div className="video-thumb-wrapper">
                <img src={v.thumb} alt={v.title} className="video-thumb" />
                <div className="video-play-btn">▶</div>
              </div>
              <div className="video-card-info">
                <span className="video-tag">{v.tag}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== VIDEO MODAL ===== */}
      {selectedVideo && (
        <div className="video-modal-overlay" onClick={() => setSelectedVideo(null)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="video-modal-close"
              onClick={() => setSelectedVideo(null)}
            >
              ✕
            </button>
            <video
              className="video-player"
              controls
              autoPlay
              src={selectedVideo.src}
            >
              Your browser does not support video.
            </video>
            <div className="video-modal-info">
              <h3>{selectedVideo.title}</h3>
              <p>{selectedVideo.desc}</p>
            </div>
          </div>
        </div>
      )}

      <Footer setPage={setPage} />
    </div>
  );
}