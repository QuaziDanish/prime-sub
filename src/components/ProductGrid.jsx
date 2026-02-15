import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { products } from '../data/products'

const ProductGrid = () => {
    return (
        <section id="products" className="section bg-surface-alt">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>Our Products</h2>
                    <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto' }}></div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            style={{
                                background: 'white',
                                borderRadius: '1rem',
                                overflow: 'hidden',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                                transition: 'transform 0.3s ease'
                            }}
                            whileHover={{ y: -10 }}
                        >
                            <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
                                <div style={{ height: '240px', overflow: 'hidden' }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                    />
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600' }}>{product.category}</span>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: '0.5rem 0' }}>{product.name}</h3>
                                    <p style={{ color: '#6b7280', marginBottom: '1rem' }}>{product.description}</p>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <span className="btn" style={{ padding: '0.5rem 0', color: 'var(--primary)', fontWeight: '600' }}>Customize & Buy &rarr;</span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ProductGrid
