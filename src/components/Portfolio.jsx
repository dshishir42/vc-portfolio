import React from 'react';
import { Link } from 'react-router-dom';
import companies from '../data/companies.json';

export default function Portfolio() {
    // Helper to generate slug
    const getSlug = (name) => name.toLowerCase().replace(/[\s().]+/g, '-');

    // Helper to parse currency strings (e.g. "$20.5M", "$1.43B") into numbers
    const parseCurrency = (str) => {
        if (!str) return 0;
        const cleanStr = str.replace(/[$,]/g, '').trim();
        const value = parseFloat(cleanStr);
        if (isNaN(value)) return 0;

        if (cleanStr.toUpperCase().endsWith('B')) return value * 1000000000;
        if (cleanStr.toUpperCase().endsWith('M')) return value * 1000000;
        if (cleanStr.toUpperCase().endsWith('K')) return value * 1000;
        return value;
    };

    // Group companies by series and sort by total_raised (lowest to highest)
    const groupedCompanies = companies.reduce((acc, company) => {
        const series = company.series;
        if (!acc[series]) acc[series] = [];
        acc[series].push(company);
        return acc;
    }, {});

    // Sort each group
    Object.keys(groupedCompanies).forEach(series => {
        groupedCompanies[series].sort((a, b) => {
            return parseCurrency(a.total_raised) - parseCurrency(b.total_raised);
        });
    });

    // Define display order
    const seriesOrder = [
        'Seed',
        'Series A',
        'Series B',
        'Series C',
        'Series D',
        'Series E',
        'Series F',
        'Series G'
    ];

    return (
        <section id="portfolio" className="section container">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Portfolio</h2>
            <p style={{ marginBottom: '4rem', color: 'var(--text-light)', maxWidth: '600px' }}>
                Partnering with category-defining companies across the industrial stack.
            </p>

            {seriesOrder.map(series => {
                const group = groupedCompanies[series];
                if (!group || group.length === 0) return null;

                return (
                    <div key={series} style={{ marginBottom: '5rem' }}>
                        <div style={{
                            borderBottom: '1px solid var(--text-color)',
                            paddingBottom: '0.5rem',
                            marginBottom: '2rem'
                        }}>
                            <h3 style={{
                                fontSize: '1rem',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                fontFamily: 'var(--font-mono)',
                                margin: 0
                            }}>
                                {series.startsWith('Public') ? 'Public Markets' : series}
                            </h3>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                            {group.map((company, index) => (
                                <Link to={`/company/${getSlug(company.name)}`} key={index} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <div style={{
                                        padding: '2rem',
                                        borderTop: '1px solid var(--border-color)',
                                        backgroundColor: 'transparent',
                                        transition: 'all 0.3s ease',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        cursor: 'pointer'
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.backgroundColor = '#fff'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                                {company.categories.map((cat, i) => (
                                                    <span key={i} style={{
                                                        display: 'inline-block',
                                                        fontSize: '0.7rem',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '0.5px',
                                                        color: 'var(--accent-color)',
                                                        border: '1px solid var(--border-color)',
                                                        padding: '2px 6px',
                                                        borderRadius: '4px'
                                                    }}>
                                                        {cat}
                                                    </span>
                                                ))}
                                            </div>
                                            <span style={{ fontSize: '1.2rem', color: 'var(--border-color)' }}>&rarr;</span>
                                        </div>
                                        <div style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--text-light)',
                                            marginBottom: '1rem',
                                            fontFamily: 'var(--font-mono)'
                                        }}>
                                            Raised: {company.total_raised}
                                        </div>

                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{company.name}</h3>
                                        <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', marginBottom: '1rem', flex: 1 }}>
                                            {company.description}
                                        </p>

                                        <div style={{ marginTop: 'auto' }}>
                                            <span style={{
                                                fontSize: '0.9rem',
                                                color: 'var(--text-color)',
                                                textDecoration: 'underline',
                                                fontWeight: 500
                                            }}>
                                                View Investment Memo
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                );
            })}
        </section>
    );
}
