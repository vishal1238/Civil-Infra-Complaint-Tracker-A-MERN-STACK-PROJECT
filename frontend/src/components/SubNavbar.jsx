import { Link, NavLink, useLocation } from 'react-router-dom';

const SubNavbar = () => {
    const location = useLocation();

    // Hide on Auth pages if needed, though usually kept for consistency or hidden like main nav
    if (['/', '/login', '/signup'].includes(location.pathname)) {
        return null;
    }

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontWeight: '500',
        fontSize: '1rem',
        padding: '0.5rem 1rem',
        borderRadius: '0.25rem',
        transition: 'background 0.2s',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
    };

    return (
        <div style={{
            background: 'rgba(30, 41, 59, 0.85)', // Navy Blue with transparency
            padding: '0.4rem 2rem',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
            position: 'sticky',
            top: 0,
            zIndex: 999,
            marginBottom: '-60px',
            backdropFilter: 'blur(8px)'
        }}>
            <Link to="/dashboard" style={linkStyle}>
                Home
            </Link>
            <Link to="/file-complaint" style={linkStyle}>
                File Complaint
            </Link>
            <Link to="/about" style={linkStyle}>
                About Us
            </Link>
            <Link to="/contact" style={linkStyle}>
                Contact Us
            </Link>
        </div>
    );
};

export default SubNavbar;
