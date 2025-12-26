import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const ReviewsSection = () => {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/feedback');
                setReviews(data);
            } catch (error) {
                console.error("Error fetching reviews", error);
            }
        };
        fetchReviews();
    }, []);

    const bannerImages = ['/banner1.png', '/banner2.png', '/banner3.png', '/banner4.png'];

    return (
        <div style={{ padding: '4rem 2rem', background: 'var(--surface-color)' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    color: 'var(--text-color)',
                    marginBottom: '3rem',
                    fontWeight: '800'
                }}>
                    Community Impact
                </h2>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    {reviews.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#64748b' }}>No community feedback yet. Be the first!</p>
                    ) : (
                        reviews.map((review, index) => (
                            <motion.div
                                key={review._id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="review-card"
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    height: '220px'
                                }}
                            >
                                {/* Left: Image (Cyclic) */}
                                <div style={{ width: '35%', minWidth: '200px' }}>
                                    <img
                                        src={review.complaint?.image ? `http://localhost:5000/${review.complaint.image.replace(/\\/g, '/')}` : bannerImages[index % bannerImages.length]}
                                        alt="Complaint Context"
                                        onError={(e) => { e.target.src = bannerImages[index % bannerImages.length]; }}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            display: 'block'
                                        }}
                                    />
                                </div>

                                {/* Right: Content */}
                                <div style={{ padding: '1.5rem', width: '65%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    {/* Rating Stars */}
                                    <div style={{ color: '#f59e0b', fontSize: '1.25rem', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                                        ))}
                                    </div>

                                    {/* Feedback Text */}
                                    <p style={{
                                        fontSize: '1.1rem',
                                        lineHeight: '1.6',
                                        color: 'var(--text-color)',
                                        fontStyle: 'italic',
                                        marginBottom: '1.5rem',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        "{review.comment}"
                                    </p>

                                    {/* Author Info */}
                                    <div>
                                        <h4 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: '700',
                                            color: 'var(--text-color)',
                                            marginBottom: '0.25rem'
                                        }}>
                                            {review.complaint?.user?.name || 'Community Member'}
                                        </h4>
                                        <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                                            {review.complaint?.category || 'Resident'}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReviewsSection;
