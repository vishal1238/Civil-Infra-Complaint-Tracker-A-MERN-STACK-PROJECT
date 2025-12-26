import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { useThemeAnimation } from '../hooks/useThemeAnimation';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const isDarkMode = theme === 'dark';
    const { ref, toggleSwitchTheme } = useThemeAnimation({
        isDarkMode,
        onDarkModeChange: () => toggleTheme()
    });

    // Hide Navbar on Login and Signup pages
    if (['/', '/login', '/signup'].includes(location.pathname)) {
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="logo">
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                    <span style={{
                        fontSize: '0.9rem',
                        color: 'var(--logo-sub)',
                        fontWeight: '600',
                        letterSpacing: '1px'
                    }}>
                        DEPARTMENT OF
                    </span>
                    <span style={{
                        fontSize: '1.2rem',
                        color: 'var(--logo-main)',
                        fontWeight: '800',
                        textTransform: 'uppercase'
                    }}>
                        CIVIC INFRASTRUCTURE & PUBLIC GRIEVANCES
                    </span>
                </Link>
            </div>
            <div className="nav-links">
                {/* Theme Toggle Button */}
                {/* Theme Toggle Button */}
                <button
                    ref={ref}
                    onClick={toggleSwitchTheme}
                    style={{
                        background: 'transparent',
                        fontSize: '1.5rem',
                        padding: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        border: '1px solid var(--border-color)',
                        width: '40px',
                        height: '40px',
                        color: 'var(--text-color)',
                        marginRight: '1rem',
                        cursor: 'pointer'
                    }}
                    title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
                >
                    {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                {user ? (
                    <>
                        <div
                            className="profile-card"
                            onClick={() => user.role === 'admin' ? navigate('/admin') : navigate('/profile')}
                            style={{ cursor: 'pointer' }}
                        >
                            {user.profilePicture ? (
                                <img
                                    src={`http://localhost:5000${user.profilePicture}`}
                                    alt="Profile"
                                    className="profile-icon"
                                    style={{ objectFit: 'cover' }}
                                />
                            ) : (
                                <span style={{ color: isDarkMode ? 'white' : 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                            )}
                            <div className="profile-details">
                                <p>{user.name}</p>
                                <p className="email">{user.email}</p>
                            </div>
                        </div>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
