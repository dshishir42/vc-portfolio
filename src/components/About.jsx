import React from 'react';

export default function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '3rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid var(--border-color)'
                }}>
                    <h2 style={{ fontSize: '2rem' }}>Mission</h2>
                    <span className="font-mono" style={{ color: 'var(--text-dim)' }}>EST. 2026</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
                    <div style={{ flex: '1 1 500px' }}>
                        <p style={{
                            fontSize: '1.75rem',
                            lineHeight: 1.4,
                            marginBottom: '2rem',
                            fontWeight: 500
                        }}>
                            Global supply chains are evolving. Energy systems are pivoting. The industrial infrastructure of the future is being built today.
                        </p>
                        <p style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-dim)',
                            lineHeight: 1.6,
                            marginBottom: '2rem'
                        }}>
                            Dhakal Ventures exists to accelerate the transition to a robust, low-carbon economy. We back founders building the atoms and infrastructure required for true energy security and supply chain stability.
                        </p>
                        <p style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-dim)',
                            lineHeight: 1.6
                        }}>
                            From critical mineral access to next-generation power generation, we deploy capital where global sustainability meets industrial capability.
                        </p>
                    </div>

                    <div style={{ flex: '1 1 300px', display: 'grid', gap: '2rem', alignContent: 'start' }}>
                        <div style={{ paddingLeft: '1.5rem', borderLeft: '1px solid var(--border-color)' }}>
                            <span className="font-mono" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem' }}>01. ENERGY SECURITY</span>
                            <p style={{ color: 'var(--text-dim)' }}>Decoupling critical dependencies and securing title to the strategic resources of the future.</p>
                        </div>
                        <div style={{ paddingLeft: '1.5rem', borderLeft: '1px solid var(--border-color)' }}>
                            <span className="font-mono" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem' }}>02. INDUSTRIAL RESILIENCE</span>
                            <p style={{ color: 'var(--text-dim)' }}>Fortifying the kinematic capability to manufacture, process, and refine essential materials.</p>
                        </div>
                        <div style={{ paddingLeft: '1.5rem', borderLeft: '1px solid var(--border-color)' }}>
                            <span className="font-mono" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem' }}>03. CLIMATE TRANSITION</span>
                            <p style={{ color: 'var(--text-dim)' }}>Moving beyond intermittent renewables to baseload, industrial-grade clean power.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
