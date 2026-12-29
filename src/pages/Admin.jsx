import { useState } from 'react';
import axios from 'axios';

export default function Admin() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file || !title) return alert('Please enter a title and select a photo');
    setLoading(true);

    try {
      // 1. Upload photo to Cloudinary
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'buddy_upload'); // අපි හදපු preset එක

      const cloudRes = await axios.post(
        'https://api.cloudinary.com/v1_1/sbmawd4i/image/upload', // ඔයාගේ cloud name
        formData
      );

      // 2. Save photo details to MongoDB via our API
      await axios.post('/api/photos', {
        title: title,
        imageUrl: cloudRes.data.secure_url,
        category: 'cute' // දැනට default එක 'cute' කරමු
      });

      alert('Photo uploaded successfully! ✅');
      setTitle('');
      setFile(null);
    } catch (error) {
      console.error(error);
      alert('Failed to upload photo. Check console for errors.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin">
      <h1>Admin Panel ⚙️</h1>
      <div className="upload-form">
        <h2>Upload New Photo</h2>
        <input 
          type="text" 
          placeholder="Photo Title (e.g., Sleeping Buddy)" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
        />
        <input 
          type="file" 
          accept="image/*"
          onChange={e => setFile(e.target.files[0])} 
        />
        <button onClick={handleUpload} disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Photo'}
        </button>
      </div>
    </div>
  );
}