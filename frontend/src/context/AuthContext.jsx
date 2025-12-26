import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in
    useEffect(() => {
        const checkUserLoggedIn = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const config = {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    };
                    const { data } = await axios.get('http://127.0.0.1:5000/api/auth/me', config);
                    setUser(data);
                } catch (error) {
                    console.error("Auth Error:", error);
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkUserLoggedIn();
    }, []);

    // Login
    const login = async (email, password) => {
        try {
            console.log('Attempting login for:', email);
            const { data } = await axios.post('http://127.0.0.1:5000/api/auth/login', {
                email,
                password,
            });
            console.log('Login successful:', data);
            localStorage.setItem('token', data.token);
            setUser(data);
            return data;
        } catch (error) {
            console.error('Login Error Details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            throw error;
        }
    };

    // Signup
    const signup = async (userData) => { // userData usually FormData for file upload or object
        // Handle FormData vs JSON
        let config = {};
        if (userData instanceof FormData) {
            config = { headers: { 'Content-Type': 'multipart/form-data' } };
        }

        const { data } = await axios.post('http://127.0.0.1:5000/api/auth/signup', userData, config);
        localStorage.setItem('token', data.token);
        setUser(data);
        return data;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
