import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import ComplaintForm from '../components/ComplaintForm';
import { FileText, Clock, CheckCircle } from 'lucide-react'; // Import Lucide Icons
import '../styles/UserProfile.css'; // Reusing profile styles for consistent list look

const FileComplaint = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('file'); // 'file', 'pending', 'closed'
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchComplaints = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/complaints/my', config);
            setComplaints(data);
        } catch (error) {
            console.error("Error fetching complaints", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'pending' || activeTab === 'closed') {
            fetchComplaints();
        }
    }, [activeTab]);

    const pendingComplaints = complaints.filter(c => c.status === 'Pending');
    const closedComplaints = complaints.filter(c => c.status === 'Closed');

    const TabButton = ({ id, label, icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            style={{
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                color: activeTab === id ? 'var(--text-color)' : 'var(--text-light)',
                background: activeTab === id ? 'var(--surface-color)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === id ? '3px solid var(--primary-color)' : '3px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
            }}
        >
            {icon}
            {label}
        </button>
    );

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background-color)', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>

                {/* Tabs Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2rem',
                    marginBottom: '3rem',
                    borderBottom: '1px solid var(--border-color)',
                    paddingBottom: '0'
                }}>
                    <TabButton id="file" label="File a Complaint" icon={<FileText size={20} />} />
                    <TabButton id="pending" label="Pending Complaints" icon={<Clock size={20} />} />
                    <TabButton id="closed" label="Resolved Complaints" icon={<CheckCircle size={20} />} />
                </div>

                {/* Content Area */}
                <div>
                    {activeTab === 'file' && (
                        <div style={{ animation: 'fadeIn 0.3s ease-in' }}>
                            <ComplaintForm
                                onClose={() => navigate('/dashboard')}
                                onSuccess={() => {
                                    alert('Complaint Submitted Successfully!');
                                    setActiveTab('pending'); // Switch to pending after submit
                                }}
                            />
                        </div>
                    )}

                    {activeTab === 'pending' && (
                        <div style={{ animation: 'fadeIn 0.3s ease-in', maxWidth: '1000px', margin: '0 auto' }}>
                            <h2 style={{ marginBottom: '2rem', color: '#b45309', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Unresolved Issues
                            </h2>
                            {loading ? <p>Loading...</p> : (
                                pendingComplaints.length === 0 ? (
                                    <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface-color)', borderRadius: '1rem', color: 'var(--text-light)' }}>
                                        <p style={{ fontSize: '1.2rem' }}>You have no pending complaints.</p>
                                        <button onClick={() => setActiveTab('file')} style={{ marginTop: '1rem', color: 'var(--text-light)', background: 'none', fontWeight: 'bold' }}>File one now →</button>
                                    </div>
                                ) : (
                                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                                        {pendingComplaints.map(c => (
                                            <div key={c._id} className="modern-card" style={{
                                                padding: '2rem',
                                                borderLeft: '5px solid #f59e0b',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '1rem'
                                            }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div>
                                                        <span className="status-badge" style={{ background: '#fff7ed', color: '#c2410c', border: '1px solid #ffedd5' }}>
                                                            {c.category} / {c.subCategory}
                                                        </span>
                                                        <h3 style={{ marginTop: '1rem', fontSize: '1.2rem', color: '#1e293b' }}>{c.description}</h3>
                                                    </div>
                                                    <span style={{ fontSize: '0.9rem', color: '#64748b' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.95rem' }}>
                                                    <span>📍</span> {c.location}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )
                            )}
                        </div>
                    )}

                    {activeTab === 'closed' && (
                        <div style={{ animation: 'fadeIn 0.3s ease-in', maxWidth: '1000px', margin: '0 auto' }}>
                            <h2 style={{ marginBottom: '2rem', color: '#15803d', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Resolved Issues
                            </h2>
                            {loading ? <p>Loading...</p> : (
                                closedComplaints.length === 0 ? (
                                    <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface-color)', borderRadius: '1rem', color: 'var(--text-light)' }}>
                                        <p style={{ fontSize: '1.2rem' }}>You have no resolved complaints yet.</p>
                                    </div>
                                ) : (
                                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                                        {closedComplaints.map(c => (
                                            <div key={c._id} className="modern-card" style={{
                                                padding: '2rem',
                                                borderLeft: '5px solid #10b981',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '1rem'
                                            }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div>
                                                        <span className="status-badge" style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #dcfce7' }}>
                                                            {c.category}
                                                        </span>
                                                        <h3 style={{ marginTop: '1rem', fontSize: '1.2rem', color: '#1e293b' }}>{c.description}</h3>
                                                    </div>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <span style={{ display: 'block', fontSize: '0.9rem', color: '#64748b' }}>Resolved on</span>
                                                        <span style={{ fontWeight: '600', color: '#15803d' }}>{c.resolvedAt ? new Date(c.resolvedAt).toLocaleDateString() : 'Recently'}</span>
                                                    </div>
                                                </div>
                                                <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                                                    <p style={{ fontSize: '0.9rem', color: '#475569', fontStyle: 'italic' }}>
                                                        Admin Note: "{c.adminNote || 'Case resolved successfully.'}"
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default FileComplaint;
