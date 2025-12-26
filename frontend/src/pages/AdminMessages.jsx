import { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Calendar, User, Reply, Send } from 'lucide-react';

const AdminMessages = () => {
    const [messages, setMessages] = useState([]);
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState('');

    const fetchMessages = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/messages', config);
            setMessages(data);
        } catch (error) {
            console.error("Error fetching messages", error);
        }
    };

    const submitReply = async (id) => {
        if (!replyText.trim()) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`http://localhost:5000/api/messages/${id}/reply`, { reply: replyText }, config);
            setReplyText('');
            setReplyingTo(null);
            fetchMessages();
        } catch (error) {
            console.error("Error sending reply", error);
            alert("Failed to send reply");
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background-color)', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-color)' }}>User Messages</h1>
                    <div style={{ background: 'var(--surface-color)', padding: '0.5rem 1rem', borderRadius: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>{messages.length}</span> Messages
                    </div>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {messages.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface-color)', borderRadius: '1rem' }}>
                            <p style={{ color: 'var(--text-light)' }}>No messages received yet.</p>
                        </div>
                    ) : (
                        messages.map(msg => (
                            <div key={msg._id} style={{
                                background: 'var(--surface-color)',
                                padding: '1.5rem',
                                borderRadius: '1rem',
                                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <div style={{ background: '#eff6ff', padding: '0.75rem', borderRadius: '50%', color: 'var(--primary-color)' }}>
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-color)' }}>{msg.name}</h3>
                                            <a href={`mailto:${msg.email}`} style={{ color: 'var(--text-light)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
                                                <Mail size={14} /> {msg.email}
                                            </a>
                                        </div>
                                    </div>
                                    <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Calendar size={14} />
                                        {new Date(msg.createdAt).toLocaleString()}
                                    </div>
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-color)', lineHeight: '1.6', fontSize: '1rem' }}>
                                        {msg.message}
                                    </p>
                                </div>

                                {/* Admin Reply Section */}
                                {msg.adminReply ? (
                                    <div style={{ marginTop: '1rem', background: '#f0fdf4', padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid #16a34a' }}>
                                        <h4 style={{ fontSize: '0.9rem', color: '#166534', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Reply size={16} /> Admin Reply
                                        </h4>
                                        <p style={{ color: '#15803d', fontSize: '0.95rem' }}>{msg.adminReply}</p>
                                        <span style={{ fontSize: '0.75rem', color: '#86efac', display: 'block', marginTop: '0.5rem' }}>
                                            Sent on {new Date(msg.repliedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                ) : (
                                    <div style={{ marginTop: '1rem' }}>
                                        {replyingTo === msg._id ? (
                                            <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                                                <textarea
                                                    value={replyText}
                                                    onChange={(e) => setReplyText(e.target.value)}
                                                    placeholder="Type your reply..."
                                                    rows="3"
                                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--primary-color)', outline: 'none' }}
                                                    autoFocus
                                                ></textarea>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        onClick={() => submitReply(msg._id)}
                                                        style={{ background: 'var(--primary-color)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                                    >
                                                        <Send size={16} /> Send Reply
                                                    </button>
                                                    <button
                                                        onClick={() => { setReplyingTo(null); setReplyText(''); }}
                                                        style={{ background: 'transparent', color: 'var(--text-light)', border: '1px solid var(--border-color)', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer' }}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setReplyingTo(msg._id)}
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}
                                            >
                                                <Reply size={18} /> Reply
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminMessages;
