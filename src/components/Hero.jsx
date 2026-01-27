import React from 'react';

const Hero = () => {
    return (
        <section id="hero">
            <div className="glass-panel" style={{ maxWidth: '800px', textAlign: 'center', padding: '4rem 2rem' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', color: '#fff', textShadow: '0 0 10px #64ffda' }}>
                    SHMILY
                </h1>
                <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Exploring the Universe of Code
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <a href="#projects" style={{
                        padding: '12px 24px',
                        background: 'var(--accent-color)',
                        color: '#000',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                    }}>
                        View Projects
                    </a>
                    <a href="#contact" style={{
                        padding: '12px 24px',
                        border: '1px solid var(--accent-color)',
                        color: 'var(--accent-color)',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                    }}>
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
