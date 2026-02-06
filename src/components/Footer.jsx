import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            padding: '2rem 0',
            marginTop: '4rem',
            borderTop: '1px solid var(--border-color)',
            textAlign: 'center',
            color: 'var(--text-light)',
            fontSize: '0.9rem'
        }}>
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Dhakal Ventures. All rights reserved.</p>
            </div>
        </footer>
    );
}
