import { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, Trash2, User, MessageSquareQuote } from 'lucide-react';

const AdminFeedbacks = () => {
    const [feedbacks, setFeedbacks] = useState([]);

    const fetchFeedbacks = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/feedback');
            setFeedbacks(data);
        } catch (error) {
            console.error("Error fetching feedbacks", error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this feedback? This action cannot be undone.")) return;

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.delete(`http://localhost:5000/api/feedback/${id}`, config);
            fetchFeedbacks(); // Refresh list
        } catch (error) {
            console.error("Error deleting feedback", error);
            alert("Failed to delete feedback");
        }
    };

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background-color)', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-color)' }}>Manage Feedbacks</h1>
                    <div style={{ background: 'var(--surface-color)', padding: '0.5rem 1rem', borderRadius: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{feedbacks.length}</span> Reviews
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {feedbacks.length === 0 ? (
                        <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '4rem', background: 'var(--surface-color)', borderRadius: '1rem' }}>
                            <p style={{ color: 'var(--text-light)' }}>No feedbacks posted yet.</p>
                        </div>
                    ) : (
                        feedbacks.map(feedback => (
                            <div key={feedback._id} style={{
                                background: 'var(--surface-color)',
                                padding: '2rem',
                                borderRadius: '1rem',
                                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                position: 'relative',
                                border: '1px solid var(--border-color)'
                            }}>
                                <button
                                    onClick={() => handleDelete(feedback._id)}
                                    style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: '#fee2e2',
                                        color: '#ef4444',
                                        border: 'none',
                                        padding: '0.5rem',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        transition: 'background 0.2s'
                                    }}
                                    title="Delete Feedback"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>

                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', color: '#fbbf24' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} fill={i < feedback.rating ? "currentColor" : "none"} stroke="currentColor" />
                                    ))}
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ color: 'var(--text-color)', lineHeight: '1.6', fontSize: '1.1rem', fontStyle: 'italic' }}>
                                        "{feedback.comment}"
                                    </p>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                                    <div style={{ background: '#e0f2fe', padding: '0.5rem', borderRadius: '50%', color: 'var(--primary-color)' }}>
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: '600', color: 'var(--text-color)', fontSize: '0.95rem' }}>
                                            {feedback.complaint?.user?.name || "Unknown User"}
                                        </p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                                            regarding {feedback.complaint?.category || "Complaint"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminFeedbacks;
