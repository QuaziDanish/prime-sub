import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const useCart = () => {
    return useContext(CartContext)
}

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart')
            return savedCart ? JSON.parse(savedCart) : []
        } catch (e) {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    const addToCart = (product, quantity, customization) => {
        setCart(prevCart => {
            const newItem = {
                id: Date.now(), // Unique ID for cart item
                product,
                quantity,
                customization
            }
            return [...prevCart, newItem]
        })
    }

    const removeFromCart = (cartItemId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== cartItemId))
    }

    const clearCart = () => {
        setCart([])
    }

    const getCartTotal = () => {
        // Assuming products will have a price later, implementing as a placeholder count for now
        return cart.reduce((total, item) => total + item.quantity, 0)
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal }}>
            {children}
        </CartContext.Provider>
    )
}
