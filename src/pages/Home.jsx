import { useState, useEffect, useRef } from 'react';
import Footer from '../Footer';

export default function Home({ setPage }) {
  const sideImages = [
    { src: '/buddy.png', alt: 'Small Buddy' },
    { src: '/buddy2.png', alt: 'Buddy 2' },
    { src: '/buddy3.png', alt: 'Buddy 3' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef(null);
  const servicesRef = useRef(null);
  const [hasPlayed, setHasPlayed] = useState(false);

  // Video Modal State
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoType, setVideoType] = useState('play');

  // Testimonials State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Testimonials Data 
  const testimonials = [
    {
      text: "Buddy is the sweetest little furball in our house! I am the one who gives her all her favourite food every day. She loves her fish and milk, and she always comes running to me when she's hungry. She is my little baby!",
      name: "Buddy's Amma",
      role: "Chief Food Provider",
      avatar: "/tes1.png"
    },
    {
      text: "I love Buddy so much, but every time I go near her, she gets scared and hides! She runs under the bed or behind the sofa whenever she sees me. I don't know why she's so scared of me, but I still love her with all my heart!",
      name: "Buddy's Appachchi",
      role: "Loves Her (But She Hides!)",
      avatar: "/test1.png"
    },
    {
      text: "I was the one who brought Buddy home! From that day, she has been ruling our hearts. She may look like a little cotton ball, but she knows exactly how to get what she wants. She's my little princess!",
      name: "Buddy's Ayya",
      role: "The One Who Brought Her Home",
      avatar: "/test2.png"
    },
    {
      text: "I love Buddy so much! I call her 'Hamunona'. She is the cutest little furball and we have so much fun together. Buddy has completely won over my heart!",
      name: "Buddy's Akka",
      role: "Loves Her (Hamunona!)",
      avatar: "/tes3.png"
    },
    {
      text: "Buddy is the love of my heart. When she's sick, I'm the one who takes care of her and gives her medicine. When she's dirty, I'm the one who bathes her. She is my little baby, and I love her more than anything in this world!",
      name: "Buddy's Human",
      role: "Her Loving Caretaker",
      avatar: "/tes4.png"
    }
  ];

  // Testimonials Next/Prev functions
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Hero Auto Change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sideImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [sideImages.length]);

  // Meow sound play function
  const playMeow = () => {
    if (!audioRef.current || hasPlayed) return;

    audioRef.current.volume = 0.7;
    audioRef.current.currentTime = 0;

    const playPromise = audioRef.current.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log("✅ Meow sound played automatically!");
          setHasPlayed(true);
        })
        .catch((err) => {
          console.log("❌ Autoplay blocked:", err);
        });
    }
  };

  // Services Section play
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayed) {
            playMeow();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => {
      if (servicesRef.current) {
        observer.unobserve(servicesRef.current);
      }
    };
  }, [hasPlayed]);

  // Scroll  try 
  useEffect(() => {
    const handleScroll = () => {
      if (!hasPlayed) {
        playMeow();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasPlayed]);

  // Video open function
  const openVideo = (type) => {
    setVideoType(type);
    setIsVideoOpen(true);
  };

  // Video source 
  const getVideoSrc = () => {
    if (videoType === 'watch') {
      return 'https://res.cloudinary.com/sbmawd4i/video/upload/v1798599628/WhatsApp_Video_2026-12-28_at_20.42.11.mp4';
    }
    return 'https://res.cloudinary.com/sbmawd4i/video/upload/v1798599557/WhatsApp_Video_2026-12-28_at_20.41.33.mp4';
  };

  const services = [
    {
      title: "18 Hours Beauty Sleep",
      desc: "If you are away for the night, Buddy will happily use your bed to get his 18 hours of beauty sleep.",
      icon: "🐱",
      color: "#5eb5f7"
    },
    {
      title: "4 AM Zoomies",
      desc: "When the clock hits 4 AM, he runs around the house like a wild tiger to keep the house active.",
      icon: "🐾",
      color: "#ff6036"
    },
    {
      title: "Lizard Hunting",
      desc: "Professional lizard catcher. He never gives up until the little gecko mysteriously disappears behind the wall.",
      icon: "🦎",
      color: "#f9b82c"
    },
    {
      title: "4 AM Locked Door Jump",
      desc: "At 4 AM sharp, he jumps onto the locked door and meows loudly until someone opens it. Then he waits for Mom to wake up and check his cat food bowl.",
      icon: "🚪",
      color: "#38d1d1"
    },
  ];

  return (
    <div className="home">
      {/* Meow Sound Effect */}
      <audio 
        ref={audioRef} 
        src="https://res.cloudinary.com/sbmawd4i/video/upload/v1798599785/dragon-studio-cat-meow-401729.mp3" 
        preload="auto"
        onError={() => console.log("❌ Audio file load error! Check /https://res.cloudinary.com/sbmawd4i/video/upload/v1798599785/dragon-studio-cat-meow-401729.mp3")}
      />

      <div className="hero">
        
        {/* left side */}
        <div className="hero-text">
          <div className="badge-container">
            <span className="paw-emoji-1">🐾</span>
            <div className="badge">
              Meet My Best Friend
            </div>
          </div>

          <h1>
            This is Buddy.<br />
            He rules the house,<br />
            I just pay the bills.
          </h1>
          
          <p>
            Welcome to Buddy's personal page. He loves sleeping 18 hours a day, 
            chasing laser pointers, and demanding treats at 3 AM. 
            He is not just a cat; he is the CEO of this house.
          </p>
          
          <button className="btn" onClick={() => setPage('gallery')}>
            See His Photos
          </button>
        </div>

        {/* දකුණු පැත්ත */}
        <div className="hero-image-container">
          <div className="hero-bg-shape"></div>
          <span className="cat-paw-top">🐾</span>
          
          <img 
            src={sideImages[currentIndex].src} 
            alt={sideImages[currentIndex].alt} 
            className={`hero-image ${currentIndex === 1 ? 'small-main-img' : ''}`} 
          />

          <div className="side-images">
            {sideImages.map((img, index) => (
              <div 
                key={index} 
                className="side-img-box"
                onClick={() => setCurrentIndex(index)}
                style={{ cursor: 'pointer' }}
              >
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>

          <span className="paw-bottom-right">🐾</span>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section className="services-section" ref={servicesRef}>
        <div className="pets-on-top">
          <img src="/buddy4.png" alt="Buddy peeking" className="top-pet pet-left" />
          <img src="/buddy5.png" alt="Buddy lying" className="top-pet pet-center" />
          <img src="/buddy6.png" alt="Buddy standing" className="top-pet pet-right" />
        </div>

        <div className="services-card">
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-item" key={index}>
                <div 
                  className="service-icon-circle" 
                  style={{ backgroundColor: service.color }}
                >
                  <span>{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT BUDDY SECTION */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-image-wrapper">
            <div className="about-bg-shape"></div>
            <div className="about-info-card">
              <div className="about-info-icon">🐱</div>
              <h3>How To Live With Buddy.</h3>
              <p>
                Pamper Buddy with 18 hours of sleep, endless treats, and a cozy bed. 
                He ensures you look and feel your best... by doing absolutely nothing.
              </p>
            </div>
            <button className="about-play-btn" onClick={() => openVideo('play')}>▶</button>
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
              He is a professional foodie who loves cat food, but when it comes to his meals, 
              he only eats fish and drinks milk! He loves his naps, chasing little creatures 
              whenever he feels like it, and spending time with his best little friend Bunny. 
              Buddy is a picky eater who never screams or makes a fuss—he's just a quiet, 
              cuddly little boss who knows exactly what he wants and gets it every single time!
            </p>
            <div className="about-buttons">
              <button className="btn about-discover-btn">Discover More</button>
              <button className="about-watch-btn" onClick={() => openVideo('watch')}>
                <span className="watch-icon">▶</span>
                Watch Videos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO MODAL */}
      {isVideoOpen && (
        <div className="video-modal-overlay" onClick={() => setIsVideoOpen(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setIsVideoOpen(false)}>×</button>
            <video className="video-player" controls autoPlay playsInline key={videoType}>
              <source src={getVideoSrc()} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* BUDDY STATS SECTION */}
      <section className="stats-section">
        <div className="stats-hero">
          <img src="/my.jpeg" alt="Buddy with owner" className="stats-hero-img" />
        </div>
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-card stat-blue">
              <div className="stat-icon stat-icon-blue">🏆</div>
              <h3 className="stat-number">18h</h3>
              <p className="stat-label">Beauty Sleep</p>
            </div>
            <div className="stat-card stat-orange">
              <div className="stat-icon stat-icon-orange">🐾</div>
              <h3 className="stat-number">50k+</h3>
              <p className="stat-label">Treats Demanded</p>
            </div>
            <div className="stat-card stat-yellow">
              <div className="stat-icon stat-icon-yellow">🐱</div>
              <h3 className="stat-number">4 AM</h3>
              <p className="stat-label">Wake-Up Calls</p>
            </div>
            <div className="stat-card stat-cyan">
              <div className="stat-icon stat-icon-cyan">🛡️</div>
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Cute Protection</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUDDY'S FAVORITE THINGS SECTION */}
      <section className="pricing-section">
        <div className="pricing-header">
          <div className="pricing-badge">Buddy's Favorites</div>
          <h2>
            Buddy's Daily<br />
            Favourite Things
          </h2>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3 className="pricing-title">Sleep Lover</h3>
            <div className="pricing-emoji">😴</div>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li>18 Hours Beauty Sleep</li>
              <li>Cozy Bed Access</li>
              <li>Sunbeam Napping</li>
              <li>Zero Interruptions</li>
              <li>Soft Blanket Included</li>
            </ul>
            <p className="pricing-note">"Do not disturb!"</p>
          </div>

          <div className="pricing-card pricing-card-featured">
            <span className="pricing-paw-top">🐾</span>
            <h3 className="pricing-title">Boss Mode</h3>
            <div className="pricing-emoji">👑</div>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li>18 Hours Beauty Sleep</li>
              <li>Fresh Fish & Milk</li>
              <li>4 AM Door Opening</li>
              <li>Lizard Hunting Time</li>
              <li>Unlimited Cuddles</li>
              <li>Bunny Playdate Included</li>
              <li>Personal Human Servant</li>
            </ul>
            <p className="pricing-note">"I rule this house!"</p>
            <span className="pricing-paw-bottom">🐾</span>
          </div>

          <div className="pricing-card">
            <h3 className="pricing-title">Foodie</h3>
            <div className="pricing-emoji">🐟</div>
            <div className="pricing-divider"></div>
            <ul className="pricing-features">
              <li>Premium Cat Food</li>
              <li>Fresh Fish Daily</li>
              <li>Warm Milk Treats</li>
              <li>Midnight Snacks</li>
              <li>Picky Eater Approved</li>
            </ul>
            <p className="pricing-note">"Fish and milk only!"</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <div className="testimonials-badge">Testimonials</div>
          <h2>
            What Buddy's Family<br />
            Says About Her
          </h2>
        </div>

        <div className="testimonials-container">
          
          <div className="testimonials-image-wrapper">
            <div className="testimonials-ring"></div>
            <div className="testimonials-bg-circle"></div>
            <img 
              src={testimonials[currentTestimonial].avatar} 
              alt={testimonials[currentTestimonial].name} 
              className="testimonials-img" 
            />
          </div>

          <div className="testimonials-content">
            <div className="testimonials-quote-icon">❝❞</div>

            <p className="testimonials-text">
              {testimonials[currentTestimonial].text}
            </p>

            <div className="testimonials-author">
              <img 
                src={testimonials[currentTestimonial].avatar} 
                alt={testimonials[currentTestimonial].name} 
                className="author-avatar" 
              />
              <div className="author-info">
                <h4>{testimonials[currentTestimonial].name}</h4>
                <p>{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            <div className="testimonials-arrows">
              <button className="arrow-btn" onClick={prevTestimonial}>←</button>
              <button className="arrow-btn" onClick={nextTestimonial}>→</button>
            </div>
          </div>
        </div>
      </section>

      {/* BUDDY'S LITTLE MOMENTS SECTION */}
      <section className="blog-section">
        <div className="blog-header">
          <div className="blog-badge">Buddy's Moments</div>
          <h2>
            Little Moments<br />
            With Buddy
          </h2>
        </div>

        <div className="blog-grid">
          
          <div className="blog-card blog-card-pink">
            <div className="blog-image-wrapper">
              <img src="/mome.jpeg" alt="Buddy sleeping" className="blog-img" />
            </div>
            <div className="blog-content">
              <div className="blog-meta blog-meta-pink">
                Moment 01 <span>▪</span> Sleepy Time
              </div>
              <h3 className="blog-title">
                The 18-Hour Beauty Sleep Champion.
              </h3>
              <p className="blog-desc">
                Buddy loves her naps more than anything. She finds the coziest spots 
                in the house and sleeps like a little angel—until 4 AM!
              </p>
            </div>
          </div>

          <div className="blog-card blog-card-cream">
            <div className="blog-image-wrapper">
              <img src="/mome1.jpeg" alt="Buddy playing" className="blog-img" />
            </div>
            <div className="blog-content">
              <div className="blog-meta blog-meta-cream">
                Moment 02 <span>▪</span> Midnight Fun
              </div>
              <h3 className="blog-title">
                The Famous 4 AM Door Jump.
              </h3>
              <p className="blog-desc">
                Every night at 4 AM, Buddy jumps on the locked door and meows until 
                someone opens it. Then she waits for her food bowl to be checked!
              </p>
            </div>
          </div>

          <div className="blog-card blog-card-blue">
            <div className="blog-image-wrapper">
              <img src="/mome3.jpeg" alt="Buddy with Bunny" className="blog-img" />
            </div>
            <div className="blog-content">
              <div className="blog-meta blog-meta-blue">
                Moment 03 <span>▪</span> Best Friends
              </div>
              <h3 className="blog-title">
                Buddy & Bunny: The Cutest Duo.
              </h3>
              <p className="blog-desc">
                Buddy's best little friend is Bunny. They spend their days together, 
                playing and cuddling—it's the sweetest friendship in the house!
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER - මෙතනට දාන්න */}
      <Footer setPage={setPage} />

    </div>
  );
}