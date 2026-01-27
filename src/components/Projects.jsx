import React from 'react';

const Projects = () => {
    const projects = [
        { title: 'Nebula Explorer', desc: 'A 3D visualization of space data.' },
        { title: 'Star Trader', desc: 'E-commerce platform for intergalactic goods.' },
        { title: 'Cosmic Chat', desc: 'Real-time messaging for astronauts.' },
    ];

    return (
        <section id="projects">
            <div style={{ maxWidth: '1000px', width: '100%' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>PROJECTS</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((proj, idx) => (
                        <div key={idx} className="glass-panel" style={{
                            transition: 'transform 0.3s ease',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>{proj.title}</h3>
                            <p>{proj.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
