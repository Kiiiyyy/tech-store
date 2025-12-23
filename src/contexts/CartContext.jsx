// src/contexts/CartContext.jsx
import { createContext, useState, useContext, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    // Load cart from localStorage
    const storedCart = localStorage.getItem('techstore_cart')
    if (storedCart) {
      setCartItems(JSON.parse(storedCart))
    }
  }, [])

  useEffect(() => {
    // Save cart to localStorage whenever it changes
    localStorage.setItem('techstore_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, quantity = 1, showToast = true) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id)
      
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { 
                ...item, 
                quantity: item.quantity + quantity,
                price: product.discountPrice || item.price,
                ...(product.discount && { 
                  originalPrice: product.originalPrice,
                  discount: product.discount,
                  discountPrice: product.discountPrice 
                })
              }
            : item
        )
      } else {
        return [...prev, { 
          ...product, 
          quantity,
          price: product.discountPrice || product.price
        }]
      }
    })
    
    if (showToast) {
      toast.success(`Added to cart!`, {
        duration: 2000,
        position: 'top-right',
        style: {
          background: '#10b981',
          color: '#fff',
        },
        icon: '🛒',
      })
    }
    
    return true
  }

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCartItems([])
    localStorage.removeItem('techstore_cart')
  }

  const getCartItemsDetails = () => {
    return cartItems.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      total: item.price * item.quantity
    }))
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItemsDetails,
    totalItems,
    subtotal
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}