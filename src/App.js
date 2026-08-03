import React, { useState } from 'react';
import { QrCode } from 'lucide-react';
import axios from 'axios';

export default function App() {
  const [points, setPoints] = useState(150);
  const [message, setMessage] = useState('');

  // Simulated scan function pointing to the live Render backend
  const handleSimulatedScan = async () => {
    try {
      const response = await axios.post('https://dekut-pulse-api.onrender.com/api/attendance/check-in', {
        user_id: 1, // Test user ID
        event_id: 1, // Test event ID
        qr_timestamp: Date.now()
      });
      setMessage(response.data.message);
      setPoints(prev => prev + 50);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Check-in failed');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '0 auto', fontFamily: 'sans-serif', padding: '16px', background: '#f8fafc', minHeight: '100vh' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#006633', color: '#fff', padding: '16px', borderRadius: '12px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '18px' }}>DeKUT Pulse</h2>
          <small style={{ opacity: 0.8 }}>School of Computer Science & IT</small>
        </div>
        <div style={{ background: '#fff', color: '#006633', fontWeight: 'bold', padding: '6px 12px', borderRadius: '20px' }}>
          🏆 {points} pts
        </div>
      </div>

      {/* Alert Banner */}
      {message && (
        <div style={{ background: '#e0f2fe', color: '#0369a1', padding: '12px', borderRadius: '8px', marginTop: '12px', textAlign: 'center' }}>
          {message}
        </div>
      )}

      {/* Main Feature Cards */}
      <h3 style={{ marginTop: '24px', color: '#1e293b' }}>Quick Check-in</h3>
      <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
        <QrCode size={48} color="#006633" />
        <p style={{ color: '#64748b', fontSize: '14px' }}>Scan live event QR code projected at venue</p>
        <button 
          onClick={handleSimulatedScan}
          style={{ width: '100%', background: '#006633', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
          Open Camera & Scan
        </button>
      </div>

      {/* Event Feed Preview */}
      <h3 style={{ marginTop: '24px', color: '#1e293b' }}>Upcoming Events</h3>
      <div style={{ background: '#fff', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>TECH</span>
        <h4 style={{ margin: '8px 0 4px 0' }}>DeKUT AI & IoT Hackathon</h4>
        <small style={{ color: '#64748b' }}>🕒 Today, 2:00 PM • Main Hall</small>
        <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: '#006633', fontWeight: 'bold' }}>+100 Points</span>
          <button style={{ background: '#f1f5f9', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold' }}>RSVP</button>
        </div>
      </div>
    </div>
  );
}