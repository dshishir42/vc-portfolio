import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            padding: scrolled ? '1rem 0' : '2rem 0',
            backgroundColor: scrolled ? 'rgba(249, 248, 246, 0.95)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            transition: 'all 0.3s ease',
            zIndex: 1000,
            borderBottom: scrolled ? '1px solid var(--border-color)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" className="logo" style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    textDecoration: 'none',
                    color: 'var(--text-color)'
                }}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z" fill="var(--text-color)" />
                        <path d="M20 20L33 12.5" stroke="var(--bg-color)" strokeWidth="2" />
                        <path d="M20 20L7 12.5" stroke="var(--bg-color)" strokeWidth="2" />
                        <path d="M20 20V35" stroke="var(--bg-color)" strokeWidth="2" />
                    </svg>
                    Dhakal Ventures
                </Link>
                <nav>
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }}>
                        <li><Link to="/investors" className="font-mono" style={{ fontSize: '0.85rem' }}>TEAM</Link></li>
                        <li><Link to="/" className="font-mono" style={{ fontSize: '0.85rem' }}>THESIS</Link></li>
                        <li><a href="/#portfolio" className="font-mono" style={{ fontSize: '0.85rem' }}>PORTFOLIO</a></li>
                        <li><a href="/#contact" className="font-mono" style={{ fontSize: '0.85rem' }}>CONTACT</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
