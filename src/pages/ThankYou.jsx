import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ThankYou() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="container" style={{
            paddingTop: '150px',
            minHeight: '80vh',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Message Received</h1>
            <p style={{
                fontSize: '1.2rem',
                maxWidth: '600px',
                color: 'var(--text-light)',
                marginBottom: '3rem',
                lineHeight: 1.6
            }}>
                Thank you for reaching out. We have received your message and will review it shortly.
            </p>

            <Link to="/" className="btn btn-primary">
                Return Home
            </Link>
        </div>
    );
}
