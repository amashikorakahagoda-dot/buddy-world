import { useState } from 'react';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Admin from './pages/Admin';
import About from './pages/About';
import Favorites from './pages/Favorites';
import Moments from './pages/Moments';
import Video from './pages/Video';
import Bunny from './pages/BuddyBaby';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const handlePageChange = (pageName) => {
    setPage(pageName);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#" className="logo" onClick={() => setPage('home')}>
          Buddy <span style={{ color: '#f58a8a' }}>pawus</span>
          <span className="logo-icon">🐾</span>
        </a>

        {/* Desktop Nav */}
        <div className="nav-links">
          <button 
            onClick={() => setPage('home')} 
            className={page === 'home' ? 'active' : ''}
          >
            Home
          </button>

          <div className="nav-dropdown">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={dropdownOpen ? 'active' : ''}
            >
              Page ▾
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <button onClick={() => handlePageChange('about')}>About</button>
                <button onClick={() => handlePageChange('favorites')}>Favorites</button>
                <button onClick={() => handlePageChange('moments')}>Moments</button>
              </div>
            )}
          </div>

          <button 
            onClick={() => setPage('gallery')} 
            className={page === 'gallery' ? 'active' : ''}
          >
            Gallery
          </button>

          <button 
            onClick={() => setPage('video')} 
            className={page === 'video' ? 'active' : ''}
          >
            Video
          </button>

          <button 
            onClick={() => setPage('bunny')} 
            className={page === 'bunny' ? 'active' : ''}
          >
            Bunny
          </button>
        </div>

        <div className="nav-right">
          <svg 
            className="search-icon" 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#111" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <div className="nav-links">
            <button 
              className="contact-btn" 
              onClick={() => setPage('admin')}
            >
              Contact Now
            </button>
          </div>

          {/* ✅ Hamburger Button - Mobile + Tablet වලට විතරයි */}
          <button 
            className="hamburger-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-icon ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </nav>

      {/* ✅ Mobile Menu - Hamburger click කරාම පේනවා */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <button 
            onClick={() => handlePageChange('home')} 
            className={page === 'home' ? 'active' : ''}
          >
            🏠 Home
          </button>

          <div className="mobile-dropdown">
            <button 
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
              className={mobileDropdownOpen ? 'active' : ''}
            >
              📄 Page {mobileDropdownOpen ? '▴' : '▾'}
            </button>
            {mobileDropdownOpen && (
              <div className="mobile-dropdown-menu">
                <button onClick={() => handlePageChange('about')}>🐱 About</button>
                <button onClick={() => handlePageChange('favorites')}>💕 Favorites</button>
                <button onClick={() => handlePageChange('moments')}>📸 Moments</button>
              </div>
            )}
          </div>

          <button 
            onClick={() => handlePageChange('gallery')} 
            className={page === 'gallery' ? 'active' : ''}
          >
            🖼️ Gallery
          </button>

          <button 
            onClick={() => handlePageChange('video')} 
            className={page === 'video' ? 'active' : ''}
          >
            🎬 Video
          </button>

          <button 
            onClick={() => handlePageChange('bunny')} 
            className={page === 'bunny' ? 'active' : ''}
          >
            🐰 Bunny
          </button>

          <button 
            className="mobile-contact-btn"
            onClick={() => handlePageChange('admin')}
          >
            📞 Contact Now
          </button>
        </div>
      )}

      {page === 'home' && <Home setPage={setPage} />}
      {page === 'about' && <About setPage={setPage} />}
      {page === 'favorites' && <Favorites setPage={setPage} />}
      {page === 'moments' && <Moments setPage={setPage} />}
      {page === 'gallery' && <Gallery setPage={setPage} />}
      {page === 'video' && <Video setPage={setPage} />}
      {page === 'bunny' && <Bunny setPage={setPage} />}
      {page === 'admin' && <Admin />}
    </div>
  );
}