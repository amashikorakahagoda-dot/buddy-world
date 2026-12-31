import { useState } from 'react';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Admin from './pages/Admin';
import About from './pages/About';
import Favorites from './pages/Favorites';
import Moments from './pages/Moments';
import Video from './pages/Video';
import Bunny from './pages/BuddyBaby';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import FAQ from './pages/FAQ';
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#" className="logo" onClick={() => handlePageChange('home')}>
          Buddy <span style={{ color: '#f58a8a' }}>pawus</span>
          <span className="logo-icon">🐾</span>
        </a>

        {/* Desktop Nav */}
        <div className="nav-links">
          <button
            onClick={() => handlePageChange('home')}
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
            onClick={() => handlePageChange('gallery')}
            className={page === 'gallery' ? 'active' : ''}
          >
            Gallery
          </button>
          <button
            onClick={() => handlePageChange('video')}
            className={page === 'video' ? 'active' : ''}
          >
            Video
          </button>
          <button
            onClick={() => handlePageChange('bunny')}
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

          {/* ✅ Contact Now → Contact page */}
          <div className="nav-links">
            <button
              className="contact-btn"
              onClick={() => handlePageChange('contact')}
            >
              Contact Now
            </button>
          </div>

          {/* ✅ Admin button */}
          <button
            className="admin-nav-btn"
            onClick={() => handlePageChange('admin')}
            title="Admin Panel"
          >
            🔐
          </button>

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
            onClick={() => handlePageChange('contact')}
          >
            📞 Contact Now
          </button>
          <button
            className="mobile-admin-btn"
            onClick={() => handlePageChange('admin')}
          >
            🔐 Admin Panel
          </button>
        </div>
      )}

      {/* Page Rendering */}
      {page === 'home' && <Home setPage={handlePageChange} />}
      {page === 'about' && <About setPage={handlePageChange} />}
      {page === 'favorites' && <Favorites setPage={handlePageChange} />}
      {page === 'moments' && <Moments setPage={handlePageChange} />}
      {page === 'gallery' && <Gallery setPage={handlePageChange} />}
      {page === 'video' && <Video setPage={handlePageChange} />}
      {page === 'bunny' && <Bunny setPage={handlePageChange} />}
      {page === 'contact' && <Contact setPage={handlePageChange} />}
      {page === 'admin' && <Admin setPage={handlePageChange} />}
      {page === 'privacy' && <Privacy setPage={handlePageChange} />}
      {page === 'terms' && <Terms setPage={handlePageChange} />}
      {page === 'faq' && <FAQ setPage={handlePageChange} />}
    </div>
  );
}