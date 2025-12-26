import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, User, Reply } from 'lucide-react';
import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Contact = () => {
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [myMessages, setMyMessages] = useState([]);

    const fetchMyMessages = async () => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const { data } = await axios.get('http://localhost:5000/api/messages/my-messages', config);
            setMyMessages(data);
        } catch (error) {
            console.error("Error fetching my messages", error);
        }
    };

    useEffect(() => {
        fetchMyMessages();
    }, [user, success]); // Refresh when success changes (new message sent)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const token = localStorage.getItem('token');
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

            await axios.post('http://localhost:5000/api/messages', formData, config);
            setSuccess(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setSuccess(false), 3000);
            fetchMyMessages();
        } catch (err) {
            setError('Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background-color)', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}
                >
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text-color)', marginBottom: '1rem' }}>Contact Us</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>We are here to help. Reach out to us for any queries or assistance.</p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                    >
                        <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                            <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '50%', color: 'var(--text-light)', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Head Office</h3>
                                <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
                                    Civic Infrastructure Bhawan,<br />
                                    Block C, Minto Road Area,<br />
                                    Connaught Place,<br />
                                    New Delhi, Delhi 110001
                                </p>
                            </div>
                        </div>

                        <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                            <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '50%', color: '#10b981', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Helpline Numbers</h3>
                                <p style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Toll Free: <strong>1800-11-2233</strong></p>
                                <p style={{ color: 'var(--text-light)' }}>Landline: <strong>011-2345-6789</strong></p>
                            </div>
                        </div>

                        <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                            <div style={{ background: '#fff7ed', padding: '1rem', borderRadius: '50%', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>Email Support</h3>
                                <p style={{ color: 'var(--text-light)' }}>General Queries: <strong>info@civictracker.gov.in</strong></p>
                                <p style={{ color: 'var(--text-light)' }}>Technical Support: <strong>support@civictracker.gov.in</strong></p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        style={{ background: 'var(--surface-color)', padding: '3rem', borderRadius: '1rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    >
                        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-color)' }}>Send us a Message</h2>
                        {success && (
                            <div style={{ marginBottom: '1rem', padding: '1rem', borderRadius: '0.5rem', background: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' }}>
                                Message sent successfully! We will get back to you soon.
                            </div>
                        )}
                        {error && (
                            <div style={{ marginBottom: '1rem', padding: '1rem', borderRadius: '0.5rem', background: '#fee2e2', color: '#991b1b', border: '1px solid #fecaca' }}>
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-light)' }}>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Rahul Kumar"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', background: 'var(--background-color)', color: 'var(--text-color)' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-light)' }}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. rahul@example.com"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', background: 'var(--background-color)', color: 'var(--text-color)' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-light)' }}>Message</label>
                                <textarea
                                    rows="4"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="How can we help you?"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', resize: 'none', background: 'var(--background-color)', color: 'var(--text-color)' }}
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    background: 'var(--primary-color)',
                                    color: 'white',
                                    padding: '1rem',
                                    borderRadius: '0.5rem',
                                    fontWeight: '700',
                                    fontSize: '1.1rem',
                                    transition: 'background 0.2s',
                                    cursor: 'pointer',
                                    opacity: loading ? 0.7 : 1
                                }}>
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* My Past Messages Section */}
                {user && myMessages.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        style={{ marginTop: '6rem' }}
                    >
                        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--text-color)', textAlign: 'center' }}>My Previous Messages</h2>
                        <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                            {myMessages.map(msg => (
                                <div key={msg._id} style={{
                                    background: 'var(--surface-color)',
                                    padding: '2rem',
                                    borderRadius: '1rem',
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                    border: '1px solid var(--border-color)'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <span style={{ fontWeight: '600', color: 'var(--primary-color)' }}>You asked:</span>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{new Date(msg.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <p style={{ color: 'var(--text-color)', marginBottom: '1.5rem', lineHeight: '1.6' }}>"{msg.message}"</p>

                                    {msg.adminReply ? (
                                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '0.5rem', borderLeft: '4px solid #10b981' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#047857', fontWeight: '700' }}>
                                                <Reply size={18} /> Admin Reply
                                            </div>
                                            <p style={{ color: '#065f46', lineHeight: '1.6' }}>{msg.adminReply}</p>
                                            <span style={{ fontSize: '0.75rem', color: '#059669', display: 'block', marginTop: '0.5rem' }}>
                                                Replied on {new Date(msg.repliedAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    ) : (
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', fontStyle: 'italic' }}>
                                            Waiting for a reply...
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Contact;
