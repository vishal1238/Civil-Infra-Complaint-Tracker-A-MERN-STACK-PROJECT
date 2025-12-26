import { useState } from 'react';
import axios from 'axios';

const FeedbackForm = ({ complaintId, onClose, onSuccess }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post(`http://localhost:5000/api/feedback/${complaintId}`, { rating, comment }, config);
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to submit feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>&times;</button>
                <h2>Submit Feedback</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Rating (1-5)</label>
                        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '1.5rem', cursor: 'pointer' }}>
                            {[1, 2, 3, 4, 5].map(star => (
                                <span
                                    key={star}
                                    onClick={() => setRating(star)}
                                    style={{ color: star <= rating ? '#fbbf24' : '#cbd5e1' }}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="form-group" style={{ marginTop: '1rem' }}>
                        <label>Comment</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                            rows="4"
                            placeholder="How was the resolution?"
                        />
                    </div>

                    <button type="submit" disabled={loading} style={{ marginTop: '1rem' }}>
                        {loading ? 'Submitting...' : 'Submit Review'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FeedbackForm;
