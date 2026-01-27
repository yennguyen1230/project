import React from 'react';

const Contact = () => {
    return (
        <section id="contact" style={{ marginBottom: '4rem' }}>
            <div className="glass-panel" style={{ maxWidth: '600px', textAlign: 'center' }}>
                <h2>GET IN TOUCH</h2>
                <p style={{ margin: '2rem 0' }}>
                    Have a project in mind or just want to say hi? I'm always open to new opportunities.
                </p>
                <a href="mailto:shmily@universe.com" style={{
                    fontSize: '1.2rem',
                    color: 'var(--accent-color)',
                    textDecoration: 'underline'
                }}>
                    shmily@universe.com
                </a>
            </div>
        </section>
    );
};

export default Contact;
