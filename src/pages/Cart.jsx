import React from 'react'
import { motion } from 'framer-motion'
import { Trash2, MessageCircle, Mail } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useCart()

    const generateOrderMessage = () => {
        let message = "Hello, I would like to place an order:%0A%0A"
        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.product.name} (Qty: ${item.quantity})%0A`
            if (item.customization.text) message += `   - Text: ${item.customization.text}%0A`
            if (item.customization.file) message += `   - Image File: ${item.customization.file}%0A`
            message += "%0A"
        })
        message += "Please let me know the total price and payment details."
        return message
    }

    const openWhatsApp = () => {
        const phoneNumber = "919325551115" // Updated to real business number
        const message = generateOrderMessage()
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
    }

    const openEmail = () => {
        const email = "primesublimations555@gmail.com"
        const subject = "New Order from Website"
        const body = generateOrderMessage().replace(/%0A/g, '%0D%0A')
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    }

    if (cart.length === 0) {
        return (
            <div className="section container" style={{ paddingTop: '8rem', textAlign: 'center', minHeight: '60vh' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Your Cart is Empty</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>Looks like you haven't added any custom items yet.</p>
                <Link to="/" className="btn btn-primary">Start Shopping</Link>
            </div>
        )
    }

    return (
        <div className="section container" style={{ paddingTop: '8rem', minHeight: '80vh' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '3rem' }}>Your Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)} Items)</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
                <style>{`
                  @media (max-width: 992px) {
                    div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
                  }
                `}</style>

                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {cart.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            style={{
                                display: 'flex',
                                gap: '1.5rem',
                                padding: '1.5rem',
                                background: 'white',
                                borderRadius: '1rem',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                                alignItems: 'center'
                            }}
                        >
                            <img src={item.product.image} alt={item.product.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '0.5rem' }} />

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontWeight: '700', fontSize: '1.1rem' }}>{item.product.name}</h3>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
                                    {item.customization.text && <div>Text: <span style={{ color: 'var(--text)' }}>"{item.customization.text}"</span></div>}
                                    {item.customization.file && <div>File: <span style={{ color: 'var(--text)' }}>{item.customization.file}</span></div>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                                <span style={{ fontWeight: '600' }}>Qty: {item.quantity}</span>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    style={{ color: '#ef4444', background: 'none', padding: '0.5rem' }}
                                    title="Remove Item"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Summary / Checkout */}
                <div style={{ background: 'var(--surface-alt)', padding: '2rem', borderRadius: '1.5rem', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '2rem' }}>Order Summary</h3>

                    <p style={{ marginBottom: '1.5rem', color: 'var(--text-light)' }}>
                        Since every item is custom-made, prices may vary based on your design requirements. Proceed to checkout to get a quote.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button onClick={openWhatsApp} className="btn" style={{ background: '#25D366', color: 'white', justifyContent: 'center', width: '100%' }}>
                            <MessageCircle size={20} style={{ marginRight: '0.5rem' }} /> Order via WhatsApp
                        </button>
                        <button onClick={openEmail} className="btn btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                            <Mail size={20} style={{ marginRight: '0.5rem' }} /> Order via Email
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
