import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { MapPin, Camera, Check, User, MessageSquare, X, MessageSquareQuote } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState('All');
    const { user } = useContext(AuthContext);
    const [selectedImage, setSelectedImage] = useState(null);

    const fetchComplaints = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/complaints', config);
            setComplaints(data);
        } catch (error) {
            console.error("Error fetching complaints", error);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, [user]);

    const handleClose = async (id) => {
        if (!window.confirm('Are you sure you want to close this complaint?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/complaints/${id}/close`, {}, config);
            fetchComplaints(); // Refresh
        } catch (error) {
            console.error("Error closing complaint", error);
            alert('Failed to close complaint');
        }
    };

    const getFilteredComplaints = () => {
        return complaints.filter(c => {
            if (filter === 'All') return true;
            return c.status === filter;
        });
    };

    const displayedComplaints = getFilteredComplaints();


    return (
        <div className="home-container" style={{ paddingTop: '8rem' }}>
            <header className="hero" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h1 style={{ fontSize: '2rem', borderBottom: '3px solid var(--primary-color)', display: 'inline-block', paddingBottom: '0.5rem', margin: 0 }}>
                        Dashboard Overview
                    </h1>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/admin/messages" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'var(--surface-color)',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '2rem',
                            textDecoration: 'none',
                            color: 'var(--text-color)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                            fontWeight: '600',
                            border: '1px solid var(--border-color)'
                        }}>
                            <MessageSquare size={20} /> View Messages
                        </Link>
                        <Link to="/admin/feedbacks" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: 'var(--surface-color)',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '2rem',
                            textDecoration: 'none',
                            color: 'var(--text-color)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                            fontWeight: '600',
                            border: '1px solid var(--border-color)'
                        }}>
                            <MessageSquareQuote size={20} /> Manage Feedbacks
                        </Link>
                    </div>
                </div>

                <div className="admin-stats">
                    <div className="stat-card">
                        <h3>Total Complaints</h3>
                        <p style={{ color: '#1e293b' }}>{complaints.length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Pending</h3>
                        <p style={{ color: '#b91c1c' }}>{complaints.filter(c => c.status === 'Pending').length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Resolved</h3>
                        <p style={{ color: '#15803d' }}>{complaints.filter(c => c.status === 'Closed').length}</p>
                    </div>
                </div>

                <div className="filters" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem' }}>
                    {['All', 'Pending', 'Closed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className="filter-btn"
                            style={{
                                background: filter === f ? 'var(--primary-color)' : 'var(--surface-color)',
                                color: filter === f ? 'white' : 'var(--text-color)',
                                border: filter === f ? 'none' : '1px solid var(--border-color)',
                                boxShadow: filter === f ? '0 4px 6px -1px rgba(0,0,0,0.1)' : 'none'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </header>

            <div className="complaints-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                {displayedComplaints.length === 0 ? (
                    <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '3rem', background: 'white', borderRadius: 'var(--radius)', opacity: 0.7 }}>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>No complaints found matching this filter.</p>
                    </div>
                ) : (
                    displayedComplaints.map(complaint => (
                        <div key={complaint._id} className="dashboard-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: `4px solid ${complaint.status === 'Pending' ? '#b91c1c' : '#15803d'}` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <span className={`status-badge ${complaint.status === 'Pending' ? 'status-pending' : 'status-closed'}`}>
                                    {complaint.status}
                                </span>
                                <span style={{ fontSize: '0.75rem', color: '#64748b', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                    {new Date(complaint.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>{complaint.category}</h3>
                                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.6' }}>{complaint.description}</p>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#64748b' }}>
                                <MapPin size={16} /> {complaint.location}
                            </div>

                            {complaint.image && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    <button
                                        onClick={() => setSelectedImage(complaint.image)}
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.875rem',
                                            color: 'var(--primary-color)',
                                            fontWeight: '600',
                                            padding: '0.5rem',
                                            background: 'var(--background-color)',
                                            borderRadius: 'var(--radius)',
                                            width: '100%',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            border: 'none'
                                        }}>
                                        <Camera size={16} /> View Attached Image
                                    </button>
                                </div>
                            )}

                            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                    <img
                                        src={complaint.user?.profilePicture ? `http://localhost:5000${complaint.user.profilePicture}` : 'https://via.placeholder.com/32'}
                                        alt="User"
                                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #e2e8f0', objectFit: 'cover' }}
                                    />
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{complaint.user?.name || 'Unknown Citizen'}</span>
                                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Reported By</span>
                                    </div>
                                </div>

                                {complaint.status === 'Pending' && (
                                    <div className="complaint-actions">
                                        <button onClick={() => handleClose(complaint._id)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: '#15803d' }}>
                                            <Check size={18} /> Mark as Resolved
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedImage && (
                <div className="modal-overlay" onClick={() => setSelectedImage(null)} style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.85)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedImage(null)}
                            style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '-40px',
                                background: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
                            }}
                        >
                            <X size={24} color="#1e293b" />
                        </button>
                        <img
                            src={`http://localhost:5000/${selectedImage}`}
                            alt="Evidence"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '90vh',
                                borderRadius: '8px',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
