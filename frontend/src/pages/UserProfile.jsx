import { useContext, useState, useEffect, useRef } from 'react';
import AuthContext from '../context/AuthContext';
import ComplaintForm from '../components/ComplaintForm';
import FeedbackForm from '../components/FeedbackForm';
import UserProfileCard from '../components/UserProfileCard';
import axios from 'axios';
import '../styles/UserProfile.css';
import { PenSquare, Eye, Phone, Clock, MapPin, CheckCircle2 } from 'lucide-react';

const UserProfile = () => {
    const { user } = useContext(AuthContext);
    const [showModal, setShowModal] = useState(false);
    const [stats, setStats] = useState({ pending: 0, closed: 0 });
    const [complaints, setComplaints] = useState([]);
    const [selectedComplaintId, setSelectedComplaintId] = useState(null);
    const formRef = useRef(null);

    const fetchComplaints = async () => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/complaints/my', config);

            setComplaints(data);
            const pending = data.filter(c => c.status === 'Pending').length;
            const closed = data.filter(c => c.status === 'Closed').length;
            setStats({ pending, closed });
        } catch (error) {
            console.error("Error fetching complaints", error);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, [user]);

    useEffect(() => {
        if (showModal && formRef.current) {
            // Small timeout to ensure DOM is ready if needed, though usually works immediately in effect
            setTimeout(() => {
                formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [showModal]);

    const pendingComplaints = complaints.filter(c => c.status === 'Pending');
    const closedComplaints = complaints.filter(c => c.status === 'Closed');

    return (
        <div style={{ background: 'var(--background-color)', minHeight: 'calc(100vh - 80px)' }}>

            <div className="profile-layout">
                {/* Left Sidebar - User Profile */}
                <aside>
                    <UserProfileCard />
                </aside>

                {/* Right Content - Stats & Actions */}
                <main>

                    {/* Stats Row */}
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h3 className="dashboard-section-title" style={{ color: 'var(--text-color)' }}>Complaint Dashboard</h3>
                        <div className="stats-container">
                            {/* Total Stats */}
                            <div className="stat-box total">
                                <h1 className="stat-number" style={{ color: 'var(--text-color)' }}>{complaints.length}</h1>
                                <p className="stat-label" style={{ color: 'var(--text-color)' }}>Total</p>
                            </div>

                            {/* Pending Stats */}
                            <div className="stat-box pending">
                                <h1 className="stat-number" style={{ color: '#b91c1c' }}>{stats.pending}</h1>
                                <p className="stat-label" style={{ color: '#b91c1c' }}>Pending</p>
                            </div>

                            {/* Resolved Stats */}
                            <div className="stat-box resolved">
                                <h1 className="stat-number" style={{ color: '#15803d' }}>{stats.closed}</h1>
                                <p className="stat-label" style={{ color: '#15803d' }}>Resolved</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h3 className="dashboard-section-title">Quick Actions</h3>
                        <div className="quick-actions-container">
                            <button
                                onClick={() => setShowModal(true)}
                                className="action-btn"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                            >
                                <PenSquare size={20} /> Write a Complaint
                            </button>

                            <button
                                onClick={() => document.getElementById('complaints-list').scrollIntoView({ behavior: 'smooth' })}
                                className="action-btn"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
                            >
                                <Eye size={20} /> Track/View Complaints
                            </button>
                        </div>
                    </div>

                    {/* Helpline Banner */}
                    <div className="helpline-banner">
                        <div className="helpline-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Phone size={24} color="white" />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.8rem', opacity: 0.9, marginBottom: '0.1rem' }}>Helpline No:</p>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', lineHeight: 1 }}>+91 347638 873678</h2>
                        </div>
                    </div>

                </main>
            </div>

            {/* Complaint List Section (Below Fold) */}
            <div id="complaints-list" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem 4rem' }}>
                <div className="complaints-list-section">
                    <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', color: 'var(--text-color)' }}>My Requests</h2>

                    <div className="sections-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
                        {/* Pending Section */}
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', color: '#b91c1c', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock size={24} /> Pending
                            </h3>
                            {pendingComplaints.length === 0 && <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>No pending requests.</p>}
                            {pendingComplaints.map(c => (
                                <div key={c._id} style={{
                                    background: 'var(--surface-color)',
                                    marginBottom: '0.75rem',
                                    padding: '1rem',
                                    borderLeft: '4px solid var(--danger-color)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    borderRadius: '0.5rem',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--danger-color)' }}>{c.category} <span style={{ fontWeight: 'normal', opacity: 0.7 }}>/ {c.subCategory}</span></span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--danger-color)' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: 'var(--text-light)' }}>{c.description}</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
                                        <MapPin size={14} /> {c.location}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Closed Section */}
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', color: '#15803d', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle2 size={24} /> Closed
                            </h3>
                            {closedComplaints.length === 0 && <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>No closed requests.</p>}
                            {closedComplaints.map(c => (
                                <div key={c._id} style={{
                                    background: 'var(--surface-color)',
                                    marginBottom: '0.75rem',
                                    padding: '1rem',
                                    borderLeft: '4px solid var(--success-color)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    borderRadius: '0.5rem',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: '700', color: 'var(--success-color)' }}>{c.category}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--success-color)' }}>Resolved: {new Date(c.resolvedAt).toLocaleDateString()}</span>
                                    </div>
                                    <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: 'var(--text-light)' }}>{c.description}</p>
                                    <div style={{ marginTop: '0.75rem' }}>
                                        <button
                                            onClick={() => setSelectedComplaintId(c._id)}
                                            style={{
                                                fontSize: '0.8rem',
                                                padding: '0.4rem 0.8rem',
                                                background: 'white',
                                                border: '1px solid #15803d',
                                                color: '#15803d',
                                                borderRadius: '0.375rem',
                                                cursor: 'pointer',
                                                fontWeight: '600'
                                            }}
                                            onMouseOver={(e) => {
                                                e.target.style.background = '#15803d';
                                                e.target.style.color = 'white';
                                            }}
                                            onMouseOut={(e) => {
                                                e.target.style.background = 'white';
                                                e.target.style.color = '#15803d';
                                            }}
                                        >
                                            Leave Feedback
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {showModal && (
                <div ref={formRef}>
                    <ComplaintForm
                        onClose={() => setShowModal(false)}
                        onSuccess={fetchComplaints}
                    />
                </div>
            )}

            {selectedComplaintId && (
                <FeedbackForm
                    complaintId={selectedComplaintId}
                    onClose={() => setSelectedComplaintId(null)}
                    onSuccess={() => alert('Feedback submitted!')}
                />
            )}
        </div>
    );
};

export default UserProfile;
