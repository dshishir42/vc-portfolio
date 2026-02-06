import React from 'react';

export default function Hero() {
    return (
        <section className="section container" style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '120px'
        }}>
            <h1 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                marginBottom: '1.5rem',
                maxWidth: '800px',
                lineHeight: '1.1'
            }}>
                Investing in the Atoms and Infrastructure of the Energy Transition.
            </h1>
            <p style={{
                fontSize: '1.25rem',
                maxWidth: '600px',
                color: 'var(--text-light)',
                marginBottom: '2.5rem'
            }}>
                Supply chain resiliency is strategic de-risking. We back founders securing control over the critical inputs—materials, processes, and energy—that underpin the future.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="#thesis" className="btn btn-primary">Our Thesis</a>
                <a href="#portfolio" className="btn">View Portfolio</a>
            </div>
        </section>
    );
}
