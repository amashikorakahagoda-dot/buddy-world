import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Admin({ setPage }) {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem('buddy-admin') === 'true'
  );
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [mediaType, setMediaType] = useState('image');
  const [category, setCategory] = useState('Buddy');
  const [loading, setLoading] = useState(false);
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('upload');

  // 💬 Reply state
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  // 🔐 Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'buddy123') {
      localStorage.setItem('buddy-admin', 'true');
      setLoggedIn(true);
      setError('');
    } else {
      setError('❌ Wrong password!');
      setPassword('');
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem('buddy-admin');
    setLoggedIn(false);
  };

  // 📸 Load media
  const loadMedia = () => {
    try {
      const savedPhotos = JSON.parse(localStorage.getItem('buddy-photos') || '[]');
      const savedVideos = JSON.parse(localStorage.getItem('buddy-videos') || '[]');
      setUploadedMedia([
        ...savedPhotos.map((p) => ({ ...p, type: 'image' })),
        ...savedVideos.map((v) => ({ ...v, type: 'video' }))
      ]);
    } catch (e) {
      console.error('Failed to load media:', e);
    }
  };

  // 💬 Load messages
  const loadMessages = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('buddy-messages') || '[]');
      setMessages(saved);
    } catch (e) {
      console.error('Failed to load messages:', e);
    }
  };

  useEffect(() => {
    loadMedia();
    loadMessages();
  }, []);

  // ☁️ Upload
  const handleUpload = async () => {
    if (!file || !title) {
      alert('Please enter a title and select a file');
      return;
    }
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'buddy_upload');

      const resourceType = mediaType === 'video' ? 'video' : 'image';
      const cloudRes = await axios.post(
        `https://api.cloudinary.com/v1_1/sbmawd4i/${resourceType}/upload`,
        formData
      );

      const newItem = {
        id: Date.now(),
        title: title,
        url: cloudRes.data.secure_url,
        category: category,
        uploadedAt: new Date().toISOString()
      };

      if (mediaType === 'video') {
        const savedVideos = JSON.parse(localStorage.getItem('buddy-videos') || '[]');
        localStorage.setItem('buddy-videos', JSON.stringify([newItem, ...savedVideos]));
      } else {
        const savedPhotos = JSON.parse(localStorage.getItem('buddy-photos') || '[]');
        localStorage.setItem('buddy-photos', JSON.stringify([newItem, ...savedPhotos]));
      }

      alert(`✅ ${mediaType === 'video' ? 'Video' : 'Photo'} uploaded!`);
      setTitle('');
      setFile(null);
      setMediaType('image');
      setCategory('Buddy');
      loadMedia();
    } catch (error) {
      console.error('Upload error:', error);
      alert('❌ Failed to upload.');
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ Delete media
  const handleDelete = (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    try {
      if (item.type === 'video') {
        const saved = JSON.parse(localStorage.getItem('buddy-videos') || '[]');
        localStorage.setItem('buddy-videos', JSON.stringify(saved.filter((v) => v.id !== item.id)));
      } else {
        const saved = JSON.parse(localStorage.getItem('buddy-photos') || '[]');
        localStorage.setItem('buddy-photos', JSON.stringify(saved.filter((p) => p.id !== item.id)));
      }
      alert('🗑️ Deleted!');
      loadMedia();
    } catch (e) {
      console.error(e);
    }
  };

  // 🗑️ Delete message
  const handleDeleteMessage = (id) => {
    if (!window.confirm('Delete this message?')) return;
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem('buddy-messages', JSON.stringify(updated));
    if (replyingTo === id) {
      setReplyingTo(null);
      setReplyText('');
    }
  };

  // ✅ Mark as read
  const markAsRead = (id) => {
    const updated = messages.map((m) =>
      m.id === id ? { ...m, read: true } : m
    );
    setMessages(updated);
    localStorage.setItem('buddy-messages', JSON.stringify(updated));
  };

  // 💬 Start reply
  const startReply = (msg) => {
    setReplyingTo(msg.id);
    setReplyText(msg.reply || '');
  };

  // 📨 Send reply
  const handleSendReply = (id) => {
    if (!replyText.trim()) {
      alert('Please type a reply first');
      return;
    }

    const updated = messages.map((m) =>
      m.id === id
        ? {
            ...m,
            reply: replyText.trim(),
            repliedAt: new Date().toISOString(),
            read: true
          }
        : m
    );

    setMessages(updated);
    localStorage.setItem('buddy-messages', JSON.stringify(updated));
    setReplyingTo(null);
    setReplyText('');
    alert('✅ Reply sent!');
  };

  // 🗑️ Delete reply
  const handleDeleteReply = (id) => {
    if (!window.confirm('Delete this reply?')) return;
    const updated = messages.map((m) =>
      m.id === id ? { ...m, reply: null, repliedAt: null } : m
    );
    setMessages(updated);
    localStorage.setItem('buddy-messages', JSON.stringify(updated));
  };

  // ❌ Not logged in - Split Screen Login (NO HINT)
  if (!loggedIn) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-split">

          {/* LEFT SIDE - Image + Info */}
          <div className="admin-login-left">
            <div className="admin-login-left-overlay">
              <div className="admin-login-brand">
                <span className="admin-login-brand-icon">🐾</span>
                <h2>Buddy Admin</h2>
              </div>

              <div className="admin-login-left-content">
                <h1>Manage Buddy's World</h1>
                <p>
                  Control photos, videos, messages, and website content all from one place.
                </p>

                <ul className="admin-login-features">
                  <li>
                    <span>📸</span> Manage photos & videos
                  </li>
                  <li>
                    <span>💬</span> View & reply to messages
                  </li>
                  <li>
                    <span>✏️</span> Upload new media content
                  </li>
                  <li>
                    <span>📞</span> Moderate contact messages
                  </li>
                </ul>
              </div>

              <div className="admin-login-left-footer">
                <span>🐱 Buddy World</span>
                <span>•</span>
                <span>Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Login Form */}
          <div className="admin-login-right">
            <div className="admin-login-form-wrapper">
              <div className="admin-login-icon">🔐</div>
              <h1>Admin Login</h1>
              <p>Enter password to access admin panel</p>

              <form onSubmit={handleLogin} className="admin-login-form">
                <div className="admin-password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password..."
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
                  🚪 Login
                </button>
              </form>

              <div className="admin-login-secure">
                🔒 Secure Admin Access
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ✅ Logged in
  return (
    <div className="admin-panel">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-left">
          <div className="admin-logo">🐾 Buddy Admin</div>
          <div className="admin-badge">{messages.length} Messages</div>
        </div>
        <div className="admin-header-right">
          <button className="admin-logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          📤 Upload Media
        </button>
        <button
          className={`admin-tab ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          💬 Messages ({messages.length})
        </button>
      </div>

      <div className="admin-content">
        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <>
            <div className="admin-edit-section">
              <h2>📤 Upload New Media</h2>

              <div className="admin-field">
                <label>Media Type</label>
                <div className="admin-media-toggle">
                  <button
                    className={`admin-media-btn ${mediaType === 'image' ? 'active' : ''}`}
                    onClick={() => setMediaType('image')}
                  >
                    📸 Photo
                  </button>
                  <button
                    className={`admin-media-btn ${mediaType === 'video' ? 'active' : ''}`}
                    onClick={() => setMediaType('video')}
                  >
                    🎬 Video
                  </button>
                </div>
              </div>

              <div className="admin-field">
                <label>Title</label>
                <input
                  type="text"
                  placeholder="e.g., Sleeping Buddy"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="admin-field">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="admin-select"
                >
                  <option value="Buddy">🐱 Buddy</option>
                  <option value="Buddy & Bunny">🐰 Buddy & Bunny</option>
                  <option value="Sleepy">😴 Sleepy</option>
                </select>
              </div>

              <div className="admin-field">
                <label>Select {mediaType === 'video' ? 'Video' : 'Photo'}</label>
                <input
                  type="file"
                  accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                  onChange={(e) => setFile(e.target.files[0])}
                />
              </div>

              <button
                className="admin-save-btn"
                onClick={handleUpload}
                disabled={loading}
              >
                {loading ? '☁️ Uploading...' : `☁️ Upload ${mediaType === 'video' ? 'Video' : 'Photo'}`}
              </button>
            </div>

            {uploadedMedia.length > 0 && (
              <div className="admin-edit-section" style={{ marginTop: '2rem' }}>
                <h2>🖼️ Uploaded Media ({uploadedMedia.length})</h2>
                <div className="admin-photos-grid">
                  {uploadedMedia.map((item) => (
                    <div className="admin-photo-card" key={item.id}>
                      {item.type === 'video' ? (
                        <video src={item.url} className="admin-video-thumb" muted controls={false} />
                      ) : (
                        <img src={item.url} alt={item.title} />
                      )}
                      <div className="admin-photo-info">
                        <h4>{item.title}</h4>
                        <span className="admin-photo-cat">{item.category}</span>
                        <span className="admin-photo-type">
                          {item.type === 'video' ? '🎬 Video' : '📸 Photo'}
                        </span>
                        <button
                          className="admin-delete-btn"
                          onClick={() => handleDelete(item)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="admin-edit-section">
            <h2>💬 Contact Messages ({messages.length})</h2>

            {messages.length === 0 && (
              <div className="admin-empty">
                <p>📭 No messages yet</p>
              </div>
            )}

            <div className="admin-messages-list">
              {messages.map((msg) => (
                <div
                  className={`admin-message-card ${!msg.read ? 'unread' : ''}`}
                  key={msg.id}
                >
                  <div className="admin-message-header">
                    <div className="admin-message-sender">
                      <div className="admin-message-avatar">
                        {msg.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4>{msg.name}</h4>
                        <p>{msg.email}</p>
                      </div>
                    </div>
                    <div className="admin-message-date">
                      {new Date(msg.date).toLocaleString()}
                    </div>
                  </div>

                  <div className="admin-message-body">
                    {msg.message}
                  </div>

                  {/* 💬 Reply display */}
                  {msg.reply && (
                    <div className="admin-reply-box">
                      <div className="admin-reply-header">
                        <span>🐾 Admin Reply</span>
                        <span className="admin-reply-date">
                          {msg.repliedAt ? new Date(msg.repliedAt).toLocaleString() : ''}
                        </span>
                      </div>
                      <p>{msg.reply}</p>
                      <button
                        className="admin-reply-delete-btn"
                        onClick={() => handleDeleteReply(msg.id)}
                      >
                        🗑️ Delete Reply
                      </button>
                    </div>
                  )}

                  {/* 💬 Reply form */}
                  {replyingTo === msg.id && (
                    <div className="admin-reply-form">
                      <textarea
                        rows="3"
                        placeholder="Type your reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        autoFocus
                      />
                      <div className="admin-reply-form-actions">
                        <button
                          className="admin-reply-send-btn"
                          onClick={() => handleSendReply(msg.id)}
                        >
                          📨 Send Reply
                        </button>
                        <button
                          className="admin-reply-cancel-btn"
                          onClick={() => {
                            setReplyingTo(null);
                            setReplyText('');
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="admin-message-actions">
                    {!msg.read && (
                      <button
                        className="admin-mark-read-btn"
                        onClick={() => markAsRead(msg.id)}
                      >
                        ✅ Mark as Read
                      </button>
                    )}
                    {!msg.reply && replyingTo !== msg.id && (
                      <button
                        className="admin-reply-btn"
                        onClick={() => startReply(msg)}
                      >
                        💬 Reply
                      </button>
                    )}
                    <button
                      className="admin-delete-msg-btn"
                      onClick={() => handleDeleteMessage(msg.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}