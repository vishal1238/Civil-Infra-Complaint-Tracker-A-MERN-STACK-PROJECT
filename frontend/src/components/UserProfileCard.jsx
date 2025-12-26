import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { Camera, Phone, Mail, Building2, IdCard, MapPin } from 'lucide-react';

const UserProfileCard = () => {
    const { user } = useContext(AuthContext);
    const [uploading, setUploading] = useState(false);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setUploading(true);
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`,
                },
            };

            await axios.post('http://localhost:5000/api/auth/upload-profile-picture', formData, config);

            // Reload to fetch updated user data (simplest way to update Context)
            window.location.reload();
        } catch (error) {
            console.error('Error uploading profile picture', error);
            alert('Failed to upload profile picture');
        } finally {
            setUploading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="user-profile-widget">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div className="widget-avatar-container" style={{ position: 'relative', cursor: 'pointer' }} onClick={() => document.getElementById('profile-upload').click()}>
                    <input
                        type="file"
                        id="profile-upload"
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleImageUpload}
                    />

                    {user.profilePicture ? (
                        <img
                            src={`http://localhost:5000${user.profilePicture}`} // Assuming relative path stored
                            alt={user.name}
                            className="widget-avatar"
                        />
                    ) : (
                        <div className="widget-avatar-initial">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                    )}

                    {/* Camera Overlay */}
                    <div className="avatar-overlay" style={{
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        background: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid white',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        {uploading ? (
                            <span style={{ fontSize: '0.8rem' }}>...</span>
                        ) : (
                            <Camera size={16} />
                        )}
                    </div>
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '1rem 0 0.25rem', color: 'var(--text-color)' }}>{user.name}</h2>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '500' }}>User Profile</p>
            </div>

            <div className="contact-details">
                <div className="detail-item">
                    <div className="icon"><Phone size={20} /></div>
                    <div>
                        <p className="label">Mobile</p>
                        <p className="value">{user.mobile || 'Not Set'}</p>
                    </div>
                </div>

                <div className="detail-item">
                    <div className="icon"><Mail size={20} /></div>
                    <div>
                        <p className="label">Email ID</p>
                        <p className="value" style={{ wordBreak: 'break-all' }}>{user.email}</p>
                    </div>
                </div>

                <div className="detail-item">
                    <div className="icon"><Building2 size={20} /></div>
                    <div>
                        <p className="label">QTR Number</p>
                        <p className="value">{user.qtrNumber || 'Not Set'}</p>
                    </div>
                </div>

                <div className="detail-item">
                    <div className="icon"><IdCard size={20} /></div>
                    <div>
                        <p className="label">EMP ID</p>
                        <p className="value">{user.empId || 'Not Set'}</p>
                    </div>
                </div>

                <div className="detail-item">
                    <div className="icon"><MapPin size={20} /></div>
                    <div>
                        <p className="label">Address</p>
                        <p className="value">{user.address || 'Not Set'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfileCard;
