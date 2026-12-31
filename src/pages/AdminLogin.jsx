import { useState } from 'react';
import { useLanguage } from '../LanguageContext';

export default function AdminLogin({ setPage }) {
  const { language } = useLanguage();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'buddy123') {
      localStorage.setItem('buddy-admin', 'true');
      setPage('admin'); // Login වුණාම Admin panel එකට යනවා
    } else {
      setError(language === 'si' ? '❌ වැරදි මුරපදයක්!' : '❌ Wrong password!');
      setPassword('');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-split">

        {/* වම් පැත්ත - පින්තූරය + Admin තොරතුරු */}
        <div className="admin-login-left">
          <div className="admin-login-left-overlay">
            <div className="admin-login-brand">
              <span className="admin-login-brand-icon">🐾</span>
              <h2>{language === 'si' ? 'බඩ්ඩි පරිපාලක' : 'Buddy Admin'}</h2>
            </div>

            <div className="admin-login-left-content">
              <h1>
                {language === 'si'
                  ? 'බඩ්ඩි ලෝකය පාලනය කරන්න'
                  : "Manage Buddy's World"}
              </h1>
              <p>
                {language === 'si'
                  ? 'ඡායාරූප, වීඩියෝ, පණිවිඩ සහ වෙබ් අඩවි අන්තර්ගතය එකම තැනකින් කළමනාකරණය කරන්න.'
                  : 'Control photos, videos, messages, and website content all from one place.'}
              </p>

              <ul className="admin-login-features">
                <li>
                  <span>📸</span>
                  {language === 'si' ? 'ඡායාරූප සහ වීඩියෝ කළමනාකරණය' : 'Manage photos & videos'}
                </li>
                <li>
                  <span>💬</span>
                  {language === 'si' ? 'පණිවිඩ බැලීම සහ පිළිතුරු දීම' : 'View & reply to messages'}
                </li>
                <li>
                  <span>✏️</span>
                  {language === 'si' ? 'වෙබ් අඩවි අන්තර්ගතය සංස්කරණය' : 'Edit website content'}
                </li>
                <li>
                  <span>📞</span>
                  {language === 'si' ? 'සම්බන්ධතා තොරතුරු යාවත්කාලීන කිරීම' : 'Update contact info'}
                </li>
              </ul>
            </div>

            <div className="admin-login-left-footer">
              <span>🐱 {language === 'si' ? 'බඩ්ඩි ලෝකය' : 'Buddy World'}</span>
              <span>•</span>
              <span>{language === 'si' ? 'ශ්‍රී ලංකාව' : 'Sri Lanka'}</span>
            </div>
          </div>
        </div>

        {/* දකුණු පැත්ත - Login Form (Hint එකක් නැත) */}
        <div className="admin-login-right">
          <div className="admin-login-form-wrapper">
            <div className="admin-login-icon">🔐</div>
            <h1>{language === 'si' ? 'පරිපාලක පිවිසුම' : 'Admin Login'}</h1>
            <p>
              {language === 'si'
                ? 'පරිපාලක පැනලයට පිවිසීමට මුරපදය ඇතුළත් කරන්න'
                : 'Enter password to access admin panel'}
            </p>

            <form onSubmit={handleLogin} className="admin-login-form">
              <div className="admin-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={language === 'si' ? 'මුරපදය ඇතුළත් කරන්න...' : 'Enter password...'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="admin-login-input"
                  autoFocus
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>

              {error && <div className="admin-login-error">{error}</div>}

              <button type="submit" className="admin-login-btn">
                {language === 'si' ? '🚪 පිවිසෙන්න' : '🚪 Login'}
              </button>
            </form>

            <div className="admin-login-secure">
              🔒 {language === 'si' ? 'ආරක්ෂිත පරිපාලක ප්‍රවේශය' : 'Secure Admin Access'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}