import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import LocationPicker from './LocationPicker';

const subCategories = {
    Road: ["Pothole", "Resurfacing", "Markings", "Damaged Divider", "Other"],
    Water: ["Leakage", "No Supply", "Contaminated Water", "Low Pressure", "Other"],
    Electricity: ["Power Cut", "Street Light Issue", "Loose Wires", "Voltage Fluctuation", "Other"],
    Sanitation: ["Garbage Pile", "Blocked Drain", "Dead Animal", "Dustbin Full", "Other"],
    Others: ["Noise Complaint", "Encroachment", "Park Maintenance", "Other"]
};

const ComplaintForm = ({ onClose, onSuccess }) => {
    const [category, setCategory] = useState('Road');
    const [subCategory, setSubCategory] = useState(subCategories['Road'][0]);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isLocating, setIsLocating] = useState(false);

    // Update subCategory when category changes
    const handleCategoryChange = (e) => {
        const newCategory = e.target.value;
        setCategory(newCategory);
        setSubCategory(subCategories[newCategory][0]);
    };

    const handleLocationSelect = async (latlng) => {
        setIsLocating(true);
        try {
            // Reverse Geocoding using Nominatim (OpenStreetMap)
            const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`);
            if (response.data && response.data.display_name) {
                setLocation(response.data.display_name);
            } else {
                setLocation(`${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`);
            }
        } catch (error) {
            console.error("Error fetching address", error);
            setLocation(`${latlng.lat.toFixed(6)}, ${latlng.lng.toFixed(6)}`);
        } finally {
            setIsLocating(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('category', category);
            formData.append('subCategory', subCategory);
            formData.append('phoneNumber', phoneNumber);
            formData.append('description', description);
            formData.append('location', location);
            if (image) {
                formData.append('image', image);
            }

            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            };

            await axios.post('http://localhost:5000/api/complaints', formData, config);
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert('Failed to submit complaint');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="complaint-form-container" style={{ maxWidth: '1000px', margin: '2rem auto', background: 'var(--navbar-bg)', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ fontSize: '2rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem', color: 'var(--text-color)' }}>
                File a Request
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Left Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="form-group">
                        <label style={{ fontSize: '1.1rem' }}>Category</label>
                        <select
                            value={category}
                            onChange={handleCategoryChange}
                            style={{ padding: '1rem', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-color)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
                        >
                            <option value="Road">Road</option>
                            <option value="Water">Water</option>
                            <option value="Electricity">Electricity</option>
                            <option value="Sanitation">Sanitation</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label style={{ fontSize: '1.1rem' }}>Sub-Category</label>
                        <select
                            value={subCategory}
                            onChange={(e) => setSubCategory(e.target.value)}
                            style={{ padding: '1rem', fontSize: '1rem', background: 'var(--input-bg)', color: 'var(--text-color)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
                        >
                            {subCategories[category].map(sub => (
                                <option key={sub} value={sub}>{sub}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label style={{ fontSize: '1.1rem' }}>Phone Number</label>
                        <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            required
                            placeholder="e.g., 9876543210"
                            style={{ padding: '1rem', fontSize: '1rem', background: 'var(--input-bg)', width: '100%', color: 'var(--text-color)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ fontSize: '1.1rem' }}>Location (Pin on Map or Type)</label>
                        <div style={{ borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                            <LocationPicker onLocationSelect={handleLocationSelect} />
                        </div>
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                            placeholder={isLocating ? "Fetching address..." : "e.g. 5th Main Road, Indiranagar"}
                            style={{
                                padding: '1rem',
                                background: isLocating ? '#334155' : '#334155',
                                fontSize: '1rem',
                                width: '100%',
                                color: 'var(--text-color)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '0.5rem'
                            }}
                        />
                    </div>
                </div>

                {/* Right Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="form-group" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <label style={{ fontSize: '1.1rem' }}>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows="6"
                            placeholder="Describe the issue in detail..."
                            style={{
                                padding: '1rem',
                                fontSize: '1rem',
                                background: 'var(--input-bg)',
                                flexGrow: 1,
                                resize: 'none',
                                color: 'var(--text-color)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '0.5rem'
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ fontSize: '1.1rem' }}>Upload Evidence (Optional)</label>
                        <div style={{
                            border: '2px dashed var(--border-color)',
                            padding: '2rem',
                            borderRadius: '0.5rem',
                            textAlign: 'center',
                            background: 'var(--input-bg)',
                            cursor: 'pointer',
                            position: 'relative'
                        }}>
                            <input
                                type="file"
                                onChange={(e) => setImage(e.target.files[0])}
                                accept="image/*"
                                style={{
                                    position: 'absolute',
                                    top: 0, left: 0, width: '100%', height: '100%',
                                    opacity: 0,
                                    cursor: 'pointer'
                                }}
                            />
                            {image ? (
                                <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>
                                    {image.name}
                                </span>
                            ) : (
                                <span style={{ color: 'var(--text-light)' }}>
                                    Drag & Drop or Click to Upload Image
                                </span>
                            )}
                        </div>
                    </div>

                    <motion.button
                        type="submit"
                        disabled={loading}
                        className="modern-submit-btn"
                        whileTap={{ scale: 0.98 }}
                    >
                        {loading ? (
                            <>
                                <span style={{
                                    width: '20px',
                                    height: '20px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTop: '2px solid white',
                                    borderRadius: '50%',
                                    display: 'inline-block',
                                    animation: 'spin 1s linear infinite'
                                }} />
                                Submitting...
                            </>
                        ) : (
                            <>
                                Submit Request
                                <span style={{ fontSize: '1.2rem' }}>→</span>
                            </>
                        )}
                    </motion.button>
                </div>
            </form>
        </div>
    );
};

export default ComplaintForm;
