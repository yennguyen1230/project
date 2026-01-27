import React from 'react';

const About = () => {
    return (
        <section id="about">
            <div className="glass-panel" style={{ maxWidth: '800px' }}>
                <h2 style={{ borderBottom: '2px solid var(--accent-color)', paddingBottom: '0.5rem', display: 'inline-block' }}>ABOUT ME</h2>
                <p style={{ marginTop: '2rem', lineHeight: '1.8', fontSize: '1.1rem' }}>
                    I am a passionate developer who loves to create beautiful and functional web applications.
                    With a background in modern web technologies, I strive to build experiences that leave a lasting impression.
                    Like the universe, my curiosity is boundless.
                </p>
            </div>
        </section>
    );
};

export default About;
