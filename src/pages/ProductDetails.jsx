import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const ProductDetails = () => {
    const { id } = useParams()
    const product = products.find(p => p.id === parseInt(id))
    const { addToCart } = useCart()
    const navigate = useNavigate()

    const [customText, setCustomText] = useState('')
    const [file, setFile] = useState(null)
    const [quantity, setQuantity] = useState(1)
    const [added, setAdded] = useState(false)

    if (!product) {
        return <div className="section container">Product not found</div>
    }

    const handleAddToCart = () => {
        addToCart(product, quantity, { text: customText, file: file ? file.name : null })
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    return (
        <div className="section container" style={{ paddingTop: '8rem' }}>
            <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>
                <ArrowLeft size={20} style={{ marginRight: '0.5rem' }} /> Back to Products
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                <style>{`
                  @media (max-width: 768px) {
                    div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
                  }
                `}</style>

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ borderRadius: '1.5rem', overflow: 'hidden', height: '500px' }}
                >
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </motion.div>

                {/* Details */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{product.category}</span>
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1rem' }}>{product.name}</h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem' }}>{product.description}</p>

                    <div style={{ background: 'var(--surface-alt)', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Customize Your Order</h3>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Add Custom Text</label>
                            <input
                                type="text"
                                placeholder="Enter name or message..."
                                value={customText}
                                onChange={(e) => setCustomText(e.target.value)}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                            />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Upload Design/Logo</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setFile(e.target.files[0])}
                                style={{ width: '100%', padding: '0.5rem', background: 'white', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
                            />
                            {file && <p style={{ fontSize: '0.875rem', color: 'green', marginTop: '0.5rem' }}>File selected: {file.name}</p>}
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Quantity</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white' }}
                                >-</button>
                                <span style={{ fontSize: '1.25rem', fontWeight: '600', width: '30px', textAlign: 'center' }}>{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white' }}
                                >+</button>
                            </div>
                        </div>

                        <button
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', background: added ? '#10b981' : 'var(--primary)' }}
                            onClick={handleAddToCart}
                            disabled={added}
                        >
                            {added ? <><Check size={20} style={{ marginRight: '0.5rem' }} /> Added to Cart</> : <><ShoppingBag size={20} style={{ marginRight: '0.5rem' }} /> Add to Cart</>}
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ProductDetails
