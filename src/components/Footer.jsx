import React from 'react'

const Footer = () => {
    return (
        <footer style={{ background: '#111827', color: 'white', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gap: '2rem', textAlign: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>PRIME SUBLIMATIONS</h3>
                        <p style={{ color: '#9ca3af', maxWidth: '500px', margin: '0 auto' }}>
                            Your one-stop shop for premium custom printing services in Aurangabad.
                        </p>
                    </div>
                    <div style={{ borderTop: '1px solid #374151', paddingTop: '2rem', marginTop: '2rem', color: '#9ca3af', fontSize: '0.875rem' }}>
                        &copy; {new Date().getFullYear()} Prime Sublimations. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
