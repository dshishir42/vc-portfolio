import React, { useState } from 'react';

export default function Thesis() {
    const pillars = [
        { title: "Discovery", desc: "Upstream subsurface intelligence & precision mapping of critical resources." },
        { title: "Material Synthesis", desc: "Advanced processing technologies to refine critical minerals sustainably." },
        { title: "Circularity", desc: "Recovering value from waste streams to close the supply chain loop." },
        { title: "Energy Infrastructure", desc: "Baseload power and grid modernization to support future energy needs." }
    ];

    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section id="thesis" className="section">
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '3rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid var(--border-color)'
                }}>
                    <h2 style={{ fontSize: '2rem' }}>Thesis</h2>
                    <span className="font-mono" style={{ color: 'var(--text-dim)' }}>U.S. SUPPLY CHAIN RESILIENCY</span>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)', // Strict 2 columns
                    gap: '2rem' // Gap for floating effect
                }}>
                    {pillars.map((pillar, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '3rem 2rem',
                                border: '1px solid var(--border-color)',
                                backgroundColor: hoveredIndex === index ? '#fff' : 'transparent',
                                transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                                transform: hoveredIndex === index ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                                boxShadow: hoveredIndex === index ? '0 15px 30px rgba(0,0,0,0.1)' : 'none',
                                cursor: 'default',
                                position: 'relative',
                                zIndex: hoveredIndex === index ? 10 : 1
                            }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <span className="font-mono" style={{ display: 'block', marginBottom: '1rem', opacity: 0.5 }}>0{index + 1}</span>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{pillar.title}</h3>
                            <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{pillar.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Responsive override for mobile */}
                <style>{`
                    @media (max-width: 768px) {
                        #thesis .container > div:last-child {
                            grid-template-columns: 1fr !important;
                        }
                    }
                `}</style>
            </div>
        </section>
    );
}
