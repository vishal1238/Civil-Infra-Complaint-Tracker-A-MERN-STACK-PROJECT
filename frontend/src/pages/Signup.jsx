import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { signup, user } = useContext(AuthContext);
    const navigate = useNavigate();

    // If user is already logged in, redirect to dashboard
    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup({ name, email, password });
            navigate('/dashboard');
        } catch (error) {
            console.error("Signup failed", error);
            alert("Signup Failed");
        }
    };

    return (
        <div style={{
            position: 'relative',
            height: '100vh',
            width: '100vw',
            overflow: 'hidden',
            backgroundColor: 'var(--background-color)'
        }}>
            {/* Full Screen Background Banner */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, var(--surface-color) 0%, var(--background-color) 100%)',
                    zIndex: 0
                }}
            >
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'url(/banner6.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.2,
                    filter: 'grayscale(100%)'
                }}></div>
            </motion.div>

            {/* Content Overlay */}
            <div style={{
                position: 'relative',
                zIndex: 10,
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2rem'
            }}>
                {/* Branding Text */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ marginBottom: '2rem', textAlign: 'center', color: 'var(--primary-color)' }}
                >
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800, textShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
                        Join the Movement
                    </h1>
                </motion.div>

                {/* Form Card */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="auth-form-container"
                    style={{
                        width: '100%',
                        maxWidth: '450px',
                        background: 'var(--glass-bg)',
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        margin: 0
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Create Account</h2>
                        <p style={{ color: 'var(--text-light)' }}>Enter your details to register.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', transition: 'all 0.3s' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', transition: 'all 0.3s' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{ padding: '1rem', paddingRight: '3rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', transition: 'all 0.3s', width: '100%' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--text-light)',
                                        cursor: 'pointer',
                                        padding: 0,
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem', background: 'var(--primary-color)', color: 'white', borderRadius: '0.5rem', transition: 'background 0.3s' }}>
                            Sign Up
                        </button>
                    </form>
                    <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Login</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
