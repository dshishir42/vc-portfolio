import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
    const [result, setResult] = useState("");
    const navigate = useNavigate();

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");

        const formData = new FormData(event.target);

        // Append FormSubmit.co specific configurations
        // Prevent captcha for cleaner UX (optional, remove if spam becomes an issue)
        // formData.append("_captcha", "false"); 
        // Redirect back to the page or a success page
        // formData.append("_next", window.location.href);

        try {
            const response = await fetch("https://formsubmit.co/ajax/dhakalshishir302@gmail.com", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                event.target.reset(); // Clear the form
                navigate('/thank-you'); // Redirect to success page
            } else {
                console.log("Error", data);
                setResult(data.message);
            }
        } catch (error) {
            console.error("Error", error);
            setResult("Something went wrong!");
        }
    };

    return (
        <section id="contact" className="section container">
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Get in Touch</h2>
                <p style={{
                    marginBottom: '3rem',
                    color: 'var(--text-light)',
                    textAlign: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1.2rem'
                }}>
                    Discussing the American Industrial Renaissance.
                </p>

                <form onSubmit={onSubmit} style={{ display: 'grid', gap: '2rem' }}>
                    {/* Access Key for Web3Forms or direct email via FormSubmit */}

                    <div className="form-group">
                        <label className="font-mono" style={labelStyle}>NAME</label>
                        <input type="text" name="name" required style={inputStyle} placeholder="Jane Doe" />
                    </div>

                    <div className="form-group">
                        <label className="font-mono" style={labelStyle}>EMAIL</label>
                        <input type="email" name="email" required style={inputStyle} placeholder="jane@example.com" />
                    </div>

                    <div className="form-group">
                        <label className="font-mono" style={labelStyle}>MESSAGE</label>
                        <textarea name="message" required style={{ ...inputStyle, minHeight: '150px', resize: 'vertical' }} placeholder="Your message here..." />
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                            SEND MESSAGE
                        </button>
                    </div>

                    <div className="font-mono" style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: '1rem', color: 'var(--text-dim)' }}>
                        {result}
                    </div>
                </form>
            </div>
        </section>
    );
}

const labelStyle = {
    display: 'block',
    fontSize: '0.75rem',
    marginBottom: '0.5rem',
    color: 'var(--text-dim)',
    letterSpacing: '1px'
};

const inputStyle = {
    width: '100%',
    padding: '0.5rem 0',
    border: 'none',
    borderBottom: '1px solid var(--border-color)',
    backgroundColor: 'transparent',
    fontFamily: 'var(--font-sans)',
    fontSize: '1rem',
    color: 'var(--text-color)',
    outline: 'none',
    transition: 'border-color 0.3s ease'
};
