import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaCalendarAlt, FaQrcode, FaExclamationTriangle } from 'react-icons/fa';

const INSTRUCTIONS = [
  { icon: '⏰', text: 'Arrive at least 10 minutes before your booking time.' },
  { icon: '📱', text: 'Show your QR code to the admin at the entrance desk.' },
  { icon: '⛔', text: 'Arriving more than 10 min late will auto-cancel your slot.' },
  { icon: '🤫', text: 'Maintain silence inside the study room at all times.' },
  { icon: '🛡️', text: 'Do not damage furniture, equipment, or any property.' },
  { icon: '📵', text: 'Keep your phone on silent mode.' },
  { icon: '🚫', text: 'Misbehavior leads to Restricted Access List.' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [upcomingBooking, setUpcomingBooking] = useState(null);
  const [stats, setStats] = useState({ total: 0, upcoming: 0, checkedIn: 0, cancelled: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await axios.get('/api/bookings/my-bookings');
      const bookings = res.data;
      const today = new Date().toISOString().split('T')[0];
      const upcoming = bookings.find(b => b.date >= today && b.status === 'confirmed');
      setUpcomingBooking(upcoming);
      setStats({
        total: bookings.length,
        upcoming: bookings.filter(b => b.status === 'confirmed').length,
        checkedIn: bookings.filter(b => b.status === 'checked-in').length,
        cancelled: bookings.filter(b => ['cancelled', 'expired'].includes(b.status)).length
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatSlot = (slot) => {
    const [start, end] = slot.split('-');
    const fmt = t => {
      const [h, m] = t.split(':');
      const ampm = +h >= 12 ? 'PM' : 'AM';
      return `${+h % 12 || 12}:${m} ${ampm}`;
    };
    return `${fmt(start)} – ${fmt(end)}`;
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="page">

      {/* Welcome Banner */}
      <div style={{ background: 'linear-gradient(135deg, #1a237e, #1565c0)', color: 'white', borderRadius: 16, padding: '28px 32px', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700 }}>👋 Welcome back, {user?.name?.split(' ')[0]}!</h2>
        <p style={{ opacity: 0.85, marginTop: 4 }}>Roll No: {user?.rollNo} • {user?.department || 'Student'}</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
          <Link to="/book" className="btn" style={{ background: 'white', color: '#1a237e', fontWeight: 700 }}>
            📅 Book a Room
          </Link>
          <Link to="/my-bookings" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
            📋 My Bookings
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Bookings', value: stats.total, icon: '📊', color: '#e8eaf6' },
          { label: 'Upcoming', value: stats.upcoming, icon: '📅', color: '#e8f5e9' },
          { label: 'Checked In', value: stats.checkedIn, icon: '✅', color: '#e3f2fd' },
          { label: 'Cancelled', value: stats.cancelled, icon: '❌', color: '#ffebee' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: s.color }}>
              <span style={{ fontSize: 22 }}>{s.icon}</span>
            </div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Booking + QR Code */}
      <div className="grid grid-2" style={{ marginBottom: 24 }}>

        {/* Upcoming Booking */}
        <div className="card">
          <h3 style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaCalendarAlt color="#1a237e" /> Upcoming Booking
          </h3>
          {upcomingBooking ? (
            <div style={{ background: '#f0f4ff', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 16 }}>{upcomingBooking.room?.name}</p>
                  <p style={{ color: '#6b7280', fontSize: 13, marginTop: 4 }}>{upcomingBooking.date}</p>
                  <p style={{ color: '#1a237e', fontWeight: 600, marginTop: 4 }}>{formatSlot(upcomingBooking.timeSlot)}</p>
                  <p style={{ color: '#6b7280', fontSize: 12, marginTop: 4 }}>ID: {upcomingBooking.bookingId}</p>
                </div>
                <span className="badge badge-success">Confirmed</span>
              </div>
              <div className="alert alert-warning" style={{ marginTop: 12, marginBottom: 0 }}>
                ⏰ <strong>Reminder:</strong> Arrive 10 minutes before your slot time!
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#6b7280' }}>
              <FaCalendarAlt style={{ fontSize: 36, opacity: 0.3, marginBottom: 8 }} />
              <p>No upcoming bookings</p>
              <Link to="/book" className="btn btn-primary" style={{ marginTop: 12 }}>Book Now</Link>
            </div>
          )}
        </div>

        {/* QR Code */}
        <div className="card">
          <h3 style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaQrcode color="#1a237e" /> Your QR Code
          </h3>
          {user?.qrCodeDataUrl ? (
            <div className="qr-container">
              <img src={user.qrCodeDataUrl} alt="QR Code" style={{ maxWidth: 200 }} />
              <p style={{ marginTop: 12, color: '#6b7280', fontSize: 13 }}>
                Show this at admin desk for check-in
              </p>
              <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
                This is your permanent QR code — do not share it
              </p>
              <div style={{ marginTop: 12, background: '#f0f2f5', borderRadius: 8, padding: 10 }}>
                <p style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>QR Code String (for manual entry):</p>
                <p style={{ fontSize: 11, fontFamily: 'monospace', wordBreak: 'break-all', color: '#1a237e' }}>
                  {user?.qrCode}
                </p>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#6b7280', padding: 24 }}>
              <FaQrcode style={{ fontSize: 36, opacity: 0.3, marginBottom: 8 }} />
              <p>QR code will appear after your first booking</p>
            </div>
          )}
        </div>

      </div>

      {/* Instructions */}
      <div className="instructions-banner">
        <h3><FaExclamationTriangle /> Library Rules & Instructions</h3>
        <ul>
          {INSTRUCTIONS.map((item, i) => (
            <li key={i}>
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default Dashboard;
