import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import companies from '../data/companies.json';

export default function CompanyDetail() {
    const { id } = useParams();
    // Simple slug matching: "Aepnus Technology" -> "aepnus-technology"
    const company = companies.find(c => c.name.toLowerCase().replace(/[\s().]+/g, '-') === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!company) {
        return (
            <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
                <h2>Company Not Found</h2>
                <Link to="/" className="btn" style={{ marginTop: '2rem' }}>Back Home</Link>
            </div>
        );
    }

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', borderTop: '1px solid var(--border-color)' }}>

            {/* Nav Back */}
            <div className="container" style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
                <Link to="/#portfolio" className="font-mono" style={{ display: 'inline-block', marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                    ← PORTFOLIO
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '1rem' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '0' }}>{company.name}</h1>
                    <a href={company.website} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        VISIT SITE ↗
                    </a>
                </div>
            </div>

            <div className="container split-layout">

                {/* Left Column: Venture Profile */}
                <div className="split-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div>
                        <span className="font-mono label">SECTOR</span>
                        <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                            {company.categories.join(' • ')}
                        </div>
                    </div>
                    <div>
                        <span className="font-mono label">STAGE</span>
                        <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>{company.series}</div>
                    </div>
                    <div>
                        <span className="font-mono label">LOCATION</span>
                        <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>{company.location}</div>
                    </div>
                    <div>
                        <span className="font-mono label">TOTAL RAISED</span>
                        <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>{company.total_raised}</div>
                    </div>
                    <div>
                        <span className="font-mono label">BACKERS</span>
                        <div style={{ fontSize: '1.1rem', lineHeight: 1.4 }}>{company.backers}</div>
                    </div>
                    <div>
                        <span className="font-mono label">TAM</span>
                        <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)' }}>{company.tam}</div>
                    </div>
                </div>

                {/* Right Column: Investment Memo */}
                <div className="split-content">

                    {/* One-line Thesis */}
                    <div style={{ marginBottom: '4rem' }}>
                        <span className="font-mono label" style={{ color: 'var(--accent-color)' }}>INVESTMENT THESIS</span>
                        <p style={{ fontSize: '1.5rem', lineHeight: 1.4, fontWeight: 500 }}>{company.thesis}</p>
                    </div>

                    <div style={{ display: 'grid', gap: '3rem' }}>
                        {/* Legacy Fields (Fallback) or New Deep Dive Fields */}

                        {company.product ? (
                            <>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Product & Tech</h3>
                                    <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{company.product}</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>People</h3>
                                    <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{company.people}</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Market & Opportunity</h3>
                                    <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{company.market}</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>The Challenge</h3>
                                    <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{company.challenge}</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>The Solution</h3>
                                    <p style={{ color: 'var(--text-dim)', lineHeight: 1.6 }}>{company.solution}</p>
                                </div>
                            </>
                        )}

                    </div>
                </div>

            </div>
        </div>
    );
}
