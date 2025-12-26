import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import FeedbackForm from '../components/FeedbackForm';
import ReviewsSection from '../components/ReviewsSection';
import axios from 'axios';
import '../styles/Home.css';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';

const Home = () => {
    const { user } = useContext(AuthContext);
    const { theme } = useTheme();
    const [stats, setStats] = useState({ total: 0, pending: 0, closed: 0 });
    const [complaints, setComplaints] = useState([]);
    const [selectedComplaintId, setSelectedComplaintId] = useState(null);
    const [currentBg, setCurrentBg] = useState(0);

    const backgrounds = [
        '/banner6.png',
        '/banner1.png',
        '/banner2.png',
        '/banner3.png',
        '/banner4.png',
        '/banner5.png'
    ];

    // Variants for Stats Cards (Directional)
    const slideLeft = {
        hidden: { opacity: 0, x: -50, y: 0, transition: { duration: 0.5 } },
        visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.5, delay: 0.2 } }
    };

    const slideDown = {
        hidden: { opacity: 0, y: -50, x: 0, transition: { duration: 0.5 } },
        visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.5, delay: 0.2 } }
    };

    const slideRight = {
        hidden: { opacity: 0, x: 50, y: 0, transition: { duration: 0.5 } },
        visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.5, delay: 0.2 } }
    };

    // Standard Slide Up for other elements
    const slideUp = {
        hidden: { opacity: 0, y: 50, transition: { duration: 0.5 } },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBg((prev) => (prev + 1) % backgrounds.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);


    const fetchStats = async () => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: 'Bearer ' + token } };
            const { data } = await axios.get('http://localhost:5000/api/complaints/stats', config);
            setStats(data);
        } catch (error) {
            console.error("Error fetching stats", error);
        }
    };

    const fetchComplaints = async () => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: 'Bearer ' + token } };
            const { data } = await axios.get('http://localhost:5000/api/complaints/my', config);
            setComplaints(data);
        } catch (error) {
            console.error("Error fetching complaints", error);
        }
    };

    useEffect(() => {
        if (user) {
            fetchStats();
            fetchComplaints();
        }
    }, [user]);

    const pendingComplaints = complaints.filter(c => c.status === 'Pending');
    const closedComplaints = complaints.filter(c => c.status === 'Closed');

    return (
        <div style={{ minHeight: '100vh', background: 'var(--surface-color)', position: 'relative', overflowX: 'hidden' }}>

            {/* Dynamic Hero Section */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '100vh',
                background: '#1e293b',
                overflow: 'hidden',
                zIndex: 1
            }}>
                {/* Slider Track */}
                <div style={{
                    display: 'flex',
                    width: `${backgrounds.length * 100}%`,
                    height: '100%',
                    transform: `translateX(-${currentBg * (100 / backgrounds.length)}%)`,
                    transition: 'transform 1s ease-in-out'
                }}>
                    {backgrounds.map((bg, index) => (
                        <div key={index} style={{ width: `${100 / backgrounds.length}%`, height: '100%', position: 'relative' }}>
                            <img
                                src={bg}
                                alt={`Banner ${index}`}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    opacity: 0.7, // User requested increased opacity
                                    display: 'block'
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Gradient Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'var(--banner-overlay)'
                }}></div>

                {/* Fade to Bottom Overlay */}
                <div style={{
                    position: 'absolute',
                    bottom: -1, // Overlap slightly to prevent sub-pixel gaps
                    left: 0,
                    width: '100%',
                    height: '150px', // Height of the fade
                    background: 'linear-gradient(to bottom, transparent, var(--surface-color))',
                    zIndex: 2,
                    pointerEvents: 'none'
                }}></div>
            </div>

            <div className="home-content" style={{
                position: 'relative',
                zIndex: 10,
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '0 2rem',
                maxWidth: '1400px',
                margin: '0 auto'
            }}>
                {/* Hero Text */}
                <div style={{
                    marginBottom: '4rem',
                    color: 'white',
                    maxWidth: '850px',
                    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2', minHeight: '120px' }}>
                        <TypeAnimation
                            sequence={[
                                'Report. Resolve. Rebuild.',
                                2000,
                                'Building a Better Tomorrow',
                                2000,
                                'Reporting Issues Safely',
                                2000,
                                'Improving Civic Life',
                                2000
                            ]}
                            wrapper="h1"
                            speed={50}
                            style={{ display: 'inline-block', margin: 0 }}
                            repeat={Infinity}
                            cursor={true}
                        />
                    </div>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, lineHeight: '1.6' }}>
                        The official platform for civic grievance redressal. Empowering citizens to shape a cleaner, safer, and smarter community.
                    </p>
                    {!user && (
                        <div style={{ marginTop: '2rem' }}>
                            <a href="/login" style={{
                                background: '#475569',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '2rem',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                marginRight: '1rem'
                            }}>Login to Report</a>
                        </div>
                    )}
                </div>
            </div>

            {/* Dashboard and Activity Sections */}
            {user && (
                <div className="home-container-inner" style={{ position: 'relative', zIndex: 20 }}>
                    {/* Stats Grid */}
                    <div className="dashboard-overview-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem', marginBottom: '3rem' }}>
                        <motion.div
                            variants={slideLeft}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                            className="modern-card card-stat total"
                        >
                            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Total Requests Handled</h2>
                            <span className="stat-value" style={{ fontSize: '3.5rem', fontWeight: '800' }}>{stats.total}</span>
                        </motion.div>

                        <motion.div
                            variants={slideDown}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                            className="modern-card card-stat pending"
                        >
                            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Pending Requests</h2>
                            <span className="stat-value text-pending" style={{ fontSize: '3.5rem', fontWeight: '800', color: '#b91c1c' }}>{stats.pending}</span>
                        </motion.div>

                        <motion.div
                            variants={slideRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                            className="modern-card card-stat closed"
                        >
                            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Resolved Requests</h2>
                            <span className="stat-value text-closed" style={{ fontSize: '3.5rem', fontWeight: '800', color: '#15803d' }}>{stats.closed}</span>
                        </motion.div>
                    </div>

                    {/* Recent Activity */}
                    <div style={{ marginBottom: '4rem' }}>
                        <motion.div
                            className="section-header"
                            variants={slideUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                        >
                            <h2 className="section-title">My Recent Activity</h2>
                        </motion.div>

                        {complaints.length === 0 ? (
                            <div className="empty-state">
                                <p>You haven't filed any complaints yet. Start by reporting an issue above.</p>
                            </div>
                        ) : (
                            <div className="requests-grid">
                                {complaints.slice(0, 6).map((c, index) => (
                                    <motion.div
                                        key={c._id}
                                        variants={slideUp}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, amount: 0.1 }}
                                        className="request-card"
                                        style={{ borderLeft: `4px solid ${c.status === 'Pending' ? '#b91c1c' : '#15803d'} ` }}
                                    >
                                        <div className="request-header">
                                            <span className="category-tag">{c.category}</span>
                                            <span className="date-tag">{new Date(c.createdAt).toLocaleDateString()}</span>
                                        </div>

                                        <div className="request-body">
                                            <p style={{ fontWeight: 500, marginBottom: '0.5rem', lineHeight: '1.5' }}>
                                                {c.description.length > 80 ? c.description.substring(0, 80) + '...' : c.description}
                                            </p>
                                            <div className="request-location">
                                                <span>📍</span> {c.location}
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f8fafc' }}>
                                            <span style={{
                                                fontSize: '0.8rem',
                                                fontWeight: '700',
                                                color: c.status === 'Pending' ? '#b91c1c' : '#15803d',
                                                textTransform: 'uppercase'
                                            }}>
                                                {c.status}
                                            </span>
                                            {c.status === 'Closed' && (
                                                <button
                                                    onClick={() => setSelectedComplaintId(c._id)}
                                                    style={{
                                                        fontSize: '0.8rem',
                                                        color: '#475569',
                                                        background: 'none',
                                                        padding: 0,
                                                        fontWeight: 600
                                                    }}
                                                >
                                                    Leave Feedback →
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}


            {selectedComplaintId && (
                <FeedbackForm
                    complaintId={selectedComplaintId}
                    onClose={() => setSelectedComplaintId(null)}
                    onSuccess={() => alert('Feedback submitted!')}
                />
            )}

            {/* Reviews Section - Publicly visible */}
            <ReviewsSection />
        </div >
    );
};

export default Home;
