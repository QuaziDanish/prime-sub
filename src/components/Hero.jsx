import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import tshirtImg from '../images/t-shirt with your fashion.jpeg'
import mugImg from '../images/coffee mug.jpeg'
import capImg from '../images/printed caps.jpeg'
import bottleImg from '../images/printed bottles.jpeg'

const Hero = () => {
    return (
        <section className="hero" style={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
            overflow: 'hidden'
        }}>
            {/* Abstract Background Shapes */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '50vw',
                height: '50vw',
                background: 'rgba(41, 172, 226, 0.1)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                zIndex: 0
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-10%',
                width: '40vw',
                height: '40vw',
                background: 'rgba(41, 172, 226, 0.15)',
                borderRadius: '50%',
                filter: 'blur(100px)',
                zIndex: 0
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr', gap: '4rem', paddingTop: '4rem' }}>
                <style>{`
          @media (min-width: 992px) {
            .container { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span style={{
                            display: 'inline-block',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            backgroundColor: 'rgba(41, 172, 226, 0.1)',
                            color: 'var(--primary)',
                            fontWeight: '600',
                            marginBottom: '1.5rem',
                            fontSize: '0.875rem'
                        }}>
                            Premium Custom Printing
                        </span>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                            lineHeight: '1.1',
                            fontWeight: '800',
                            marginBottom: '1.5rem',
                            color: '#111827'
                        }}>
                            Bring Your Ideas to <span style={{ color: 'var(--primary)' }}>Life.</span>
                        </h1>
                        <p style={{
                            fontSize: '1.125rem',
                            color: '#4b5563',
                            marginBottom: '2.5rem',
                            maxWidth: '32rem',
                            lineHeight: '1.7'
                        }}>
                            High-quality sublimation printing for T-shirts, mugs, pillows, and more. Located in the heart of Aurangabad.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#products" className="btn btn-primary">
                                View Products
                            </a>
                            <a href="#contact" className="btn" style={{ background: 'white', border: '1px solid #e5e7eb', color: '#374151' }}>
                                Contact Us <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                            </a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                >
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '1rem',
                        width: '100%',
                        maxWidth: '550px'
                    }}>
                        {/* T-Shirt */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            style={{
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                aspectRatio: '0.8'
                            }}
                        >
                            <img
                                src={tshirtImg}
                                alt="Custom Printed T-Shirt"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>

                        {/* Mug - Offset down */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            style={{
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                aspectRatio: '0.8',
                                marginTop: '2rem'
                            }}
                        >
                            <img
                                src={mugImg}
                                alt="Printed Coffee Mug"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>

                        {/* Cap - Offset up */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            style={{
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                aspectRatio: '0.8',
                                marginTop: '-2rem'
                            }}
                        >
                            <img
                                src={capImg}
                                alt="Custom Cap"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>

                        {/* Bottle */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            style={{
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                aspectRatio: '0.8'
                            }}
                        >
                            <img
                                src={bottleImg}
                                alt="Printed Bottle"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
