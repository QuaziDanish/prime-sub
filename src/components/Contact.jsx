import React from 'react'
import { MapPin, Mail, Phone, Clock } from 'lucide-react'

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem' }}>
                    <style>{`
             @media (min-width: 768px) {
               .contact-grid { grid-template-columns: 1fr 1fr !important; }
             }
           `}</style>
                    <div className="contact-grid" style={{ display: 'grid', gap: '4rem' }}>

                        {/* Contact Info */}
                        <div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '2rem' }}>Get in Touch</h2>
                            <p style={{ fontSize: '1.1rem', color: '#4b5563', marginBottom: '3rem' }}>
                                Have a custom order or query? We'd love to hear from you. Visit our store or drop us an email.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    <div style={{ background: 'rgba(41, 172, 226, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--primary)' }}>
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.25rem' }}>Visit Us</h4>
                                        <p style={{ color: '#4b5563' }}>Opp. Arhan Gold, Lota Karanja Circle,<br />Aurangabad, Maharashtra</p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    <div style={{ background: 'rgba(41, 172, 226, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--primary)' }}>
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.25rem' }}>Email Us</h4>
                                        <a href="mailto:primesublimations555@gmail.com" style={{ color: 'var(--primary)', fontWeight: '500' }}>primesublimations555@gmail.com</a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    <div style={{ background: 'rgba(41, 172, 226, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--primary)' }}>
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.25rem' }}>Opening Hours</h4>
                                        <p style={{ color: '#4b5563' }}>Mon - Sat: 10:00 AM - 8:00 PM<br />Sunday: Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div style={{ width: '100%', height: '100%', minHeight: '400px', background: '#e5e7eb', borderRadius: '1.5rem', overflow: 'hidden' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.123456789!2d75.333333!3d19.883333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDUzJzAwLjAiTiA3NcKwMjAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1614000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
