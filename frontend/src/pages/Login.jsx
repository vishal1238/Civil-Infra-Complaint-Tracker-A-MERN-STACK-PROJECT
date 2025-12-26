import { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, user } = useContext(AuthContext);
    const navigate = useNavigate();

    // If user is already logged in, redirect to dashboard
    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);
        try {
            // Artificial delay for stylish loading effect
            await new Promise(resolve => setTimeout(resolve, 2000));

            await login(email, password);
            setSuccess('Login Successful! Redirecting...');
            // Delay redirect to show success message
            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);
        } catch (error) {
            console.error("Login failed", error);
            setIsLoading(false); // Only stop loading if failed, otherwise keep loading showing success

            // Construct a detailed debug message
            let debugMsg = "Login Failed";
            if (error.response) {
                // Backend responded (e.g., 400, 401, 500)
                debugMsg = error.response.data?.message || `Error ${error.response.status}: ${error.response.statusText}`;
            } else if (error.request) {
                // No response received (Network Error)
                debugMsg = "Network Error: Cannot reach server at http://127.0.0.1:5000";
            } else {
                // Request setup error
                debugMsg = error.message;
            }
            setError(debugMsg);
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
                        Civic Infrastructure <br /> Tracker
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
                        background: 'var(--glass-bg)', // Adapts to theme
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        margin: 0,
                        padding: '2.5rem',
                        borderRadius: '1rem'
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Welcome Back</h2>
                        <p style={{ color: 'var(--text-light)' }}>Please enter your details to sign in.</p>
                    </div>

                    {/* Messages Animation */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                key="error-msg"
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                style={{
                                    color: '#721c24',
                                    backgroundColor: '#f8d7da',
                                    borderColor: '#f5c6cb',
                                    padding: '0.75rem',
                                    marginBottom: '1rem',
                                    borderRadius: '0.25rem',
                                    fontSize: '0.9rem',
                                    textAlign: 'center',
                                    overflow: 'hidden'
                                }}
                            >
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                key="success-msg"
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                style={{
                                    color: '#155724',
                                    backgroundColor: '#d4edda',
                                    borderColor: '#c3e6cb',
                                    padding: '0.75rem',
                                    marginBottom: '1rem',
                                    borderRadius: '0.25rem',
                                    fontSize: '0.9rem',
                                    textAlign: 'center',
                                    overflow: 'hidden'
                                }}
                            >
                                {success}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', outline: 'none', transition: 'all 0.3s', width: '100%', marginBottom: '1rem' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <div style={{ position: 'relative', marginBottom: '1rem' }}>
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
                                        background: 'transparent',
                                        border: 'none',
                                        color: 'var(--text-light)',
                                        cursor: 'pointer',
                                        padding: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        zIndex: 10,
                                        width: 'auto',
                                        marginTop: 0,
                                        boxShadow: 'none'
                                    }}
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                marginTop: '1rem',
                                padding: '1rem',
                                fontSize: '1.1rem',
                                background: isLoading ? 'var(--primary-hover)' : 'var(--primary-color)',
                                color: 'white',
                                borderRadius: '0.5rem',
                                transition: 'all 0.3s',
                                width: '100%',
                                cursor: isLoading ? 'wait' : 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            {isLoading ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                    style={{
                                        width: '20px',
                                        height: '20px',
                                        border: '3px solid rgba(255,255,255,0.3)',
                                        borderTop: '3px solid white',
                                        borderRadius: '50%'
                                    }}
                                />
                            ) : "Sign In"}
                        </button>
                    </form>
                    <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-light)' }}>
                        Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Sign up</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
