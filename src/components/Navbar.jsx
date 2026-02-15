import React, { useState, useEffect } from 'react'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import logoImg from '../images/Logo.png'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { getCartTotal } = useCart()
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/#products' }, // Use hash link for scroll on home
        { name: 'Contact', href: '/#contact' },
    ]

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1000,
            transition: 'all 0.3s ease',
            backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            padding: scrolled ? '0.5rem 0' : '1rem 0',
            boxShadow: scrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src={logoImg}
                        alt="Prime Sublimations Logo"
                        style={{
                            height: scrolled ? '80px' : '100px',
                            transition: 'height 0.3s ease'
                        }}
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="desktop-menu" style={{ display: 'none', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            style={{
                                fontWeight: '500',
                                color: scrolled ? 'var(--text)' : 'var(--text)',
                                opacity: 0.9
                            }}
                            className="hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link to="/cart" style={{ position: 'relative', color: scrolled ? 'var(--text)' : 'var(--text)' }}>
                        <ShoppingCart size={24} />
                        {getCartTotal() > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--primary)',
                                color: 'white',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {getCartTotal()}
                            </span>
                        )}
                    </Link>
                </div>
                <style>{`
          @media (min-width: 768px) {
            .desktop-menu { display: flex !important; }
            .mobile-toggle { display: none !important; }
          }
        `}</style>

                {/* Mobile Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/cart" className="mobile-toggle" style={{ position: 'relative', color: 'var(--text)', marginRight: '0.5rem' }}>
                        <ShoppingCart size={24} />
                        {getCartTotal() > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--primary)',
                                color: 'white',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {getCartTotal()}
                            </span>
                        )}
                    </Link>

                    <button
                        className="mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        style={{ color: 'var(--text)' }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            overflow: 'hidden',
                            backgroundColor: 'white',
                            borderBottom: '1px solid #e5e7eb'
                        }}
                    >
                        <div className="container" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    onClick={() => setIsOpen(false)}
                                    style={{ fontSize: '1.1rem', fontWeight: '500', padding: '0.5rem 0' }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/cart" onClick={() => setIsOpen(false)} style={{ fontSize: '1.1rem', fontWeight: '500', padding: '0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Your Cart <span style={{ background: 'var(--primary)', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '1rem', fontSize: '0.9rem' }}>{getCartTotal()}</span>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Navbar
