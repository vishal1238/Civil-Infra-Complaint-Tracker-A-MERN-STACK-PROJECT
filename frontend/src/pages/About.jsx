import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'var(--background-color)' }}>
            {/* Hero Section */}
            <div style={{
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                color: 'white',
                padding: '6rem 2rem',
                textAlign: 'center'
            }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: '800' }}
                >
                    Serving the Nation
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9 }}
                >
                    The Department of Civic Infrastructure & Public Grievances is dedicated to building a cleaner, safer, and smarter India.
                </motion.p>
            </div>

            {/* Mission & Vision */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ background: 'var(--surface-color)', padding: '2.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    >
                        <h2 style={{ color: 'var(--text-light)', marginBottom: '1rem', fontSize: '2rem' }}>Our Mission</h2>
                        <p style={{ color: 'var(--text-light)', lineHeight: '1.7', fontSize: '1.1rem' }}>
                            To empower every citizen with a seamless platform for reporting civic issues, ensuring transparency, accountability, and rapid resolution in alignment with the <strong>Swachh Bharat Abhiyan</strong> and <strong>Smart Cities Mission</strong>.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ background: 'var(--surface-color)', padding: '2.5rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    >
                        <h2 style={{ color: '#059669', marginBottom: '1rem', fontSize: '2rem' }}>Our Vision</h2>
                        <p style={{ color: 'var(--text-light)', lineHeight: '1.7', fontSize: '1.1rem' }}>
                            A responsive governance framework where technology bridges the gap between the administration and the public, covering over <strong>500+ cities</strong> across India.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Statistics */}
            <div ref={ref} style={{ background: '#1e293b', color: 'white', padding: '4rem 2rem', textAlign: 'center' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div style={{ transform: isInView ? 'scale(1)' : 'scale(0.8)', opacity: isInView ? 1 : 0, transition: 'all 0.5s ease-out' }}>
                        <h3 style={{ fontSize: '3rem', fontWeight: '700', color: '#cbd5e1' }}>50+</h3>
                        <p style={{ fontSize: '1.1rem', opacity: 0.8 }}>Cities Covered</p>
                    </div>
                    <div style={{ transform: isInView ? 'scale(1)' : 'scale(0.8)', opacity: isInView ? 1 : 0, transition: 'all 0.5s ease-out 0.2s' }}>
                        <h3 style={{ fontSize: '3rem', fontWeight: '700', color: '#10b981' }}>10L+</h3>
                        <p style={{ fontSize: '1.1rem', opacity: 0.8 }}>Grievances Resolved</p>
                    </div>
                    <div style={{ transform: isInView ? 'scale(1)' : 'scale(0.8)', opacity: isInView ? 1 : 0, transition: 'all 0.5s ease-out 0.4s' }}>
                        <h3 style={{ fontSize: '3rem', fontWeight: '700', color: '#f59e0b' }}>24/7</h3>
                        <p style={{ fontSize: '1.1rem', opacity: 0.8 }}>Support Active</p>
                    </div>
                </div>
            </div>

            {/* Team/Leadership Placeholder */}
            <div style={{ maxWidth: '1000px', margin: '4rem auto', textAlign: 'center', padding: '0 2rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>Leadership</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: '3rem' }}>Guided by experienced administrators committed to public service.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                        <div style={{ width: '100px', height: '100px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1rem' }}></div>
                        <h3 style={{ fontSize: '1.25rem' }}>Dr. A.K. Sharma</h3>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Director General</p>
                    </div>
                    <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                        <div style={{ width: '100px', height: '100px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1rem' }}></div>
                        <h3 style={{ fontSize: '1.25rem' }}>Ms. Priya Singh</h3>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Chief Engineer</p>
                    </div>
                    <div style={{ background: 'var(--surface-color)', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                        <div style={{ width: '100px', height: '100px', background: '#e2e8f0', borderRadius: '50%', margin: '0 auto 1rem' }}></div>
                        <h3 style={{ fontSize: '1.25rem' }}>Mr. Rajesh Verma</h3>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Head of Operations</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
