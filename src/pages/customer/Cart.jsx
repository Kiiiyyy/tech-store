// src/pages/customer/Cart.jsx
import { useState, useEffect, lazy, Suspense } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, LogIn } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

// Lazy load komponen yang lebih berat jika ada
// (Dalam kasus ini tidak ada komponen eksternal yang bisa dilazy, tapi kita bisa optimasi gambar)

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [imageLoading, setImageLoading] = useState({})

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty', {
        duration: 2000,
      })
      return
    }
    
    // Jika belum login, redirect ke login
    if (!user) {
      navigate('/login', { 
        state: { 
          from: '/checkout',
          message: 'Login to complete checkout'
        } 
      })
      return
    }
    
    navigate('/checkout')
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: price >= 1000000 ? 'compact' : 'standard',
      minimumFractionDigits: 0,
      maximumFractionDigits: price >= 1000000 ? 1 : 0
    }).format(price)
  }

  // Loading fallback untuk empty cart
  const EmptyCartFallback = () => (
    <div className="text-center py-8 xs:py-10 sm:py-12">
      <ShoppingBag className="h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 text-gray-400 mx-auto mb-3 xs:mb-4" />
      <h2 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-1 xs:mb-2">Your cart is empty</h2>
      <p className="text-gray-600 mb-4 xs:mb-6 text-sm xs:text-base">Add some products to your cart!</p>
      <Link
        to="/products"
        className="inline-flex items-center px-4 xs:px-5 sm:px-6 py-2 xs:py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm xs:text-base"
      >
        Start Shopping
      </Link>
    </div>
  )

  if (cartItems.length === 0) {
    return <EmptyCartFallback />
  }

  const tax = subtotal * 0.11 // 11% PPN
  const shipping = subtotal > 500000 ? 0 : 25000
  const grandTotal = subtotal + tax + shipping

  const handleImageLoad = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  const handleImageError = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  return (
    <div className="space-y-4 xs:space-y-6 sm:space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">Shopping Cart</h1>
        {!user && (
          <div className="flex items-center text-xs xs:text-sm text-amber-600 bg-amber-50 px-2 xs:px-3 py-1 xs:py-1.5 rounded-full">
            <LogIn className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-1.5" />
            <span className="hidden xs:inline">Login required for checkout</span>
            <span className="xs:hidden">Login required</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xs:gap-6 sm:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3 xs:space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 xs:p-4 flex flex-col xs:flex-row xs:items-center gap-3 xs:gap-4 hover:shadow-md transition-shadow"
            >
              {/* Product Image dengan lazy loading */}
              <div className="relative w-full xs:w-auto">
                <div className="aspect-square w-full xs:w-20 sm:w-24 bg-gray-100 rounded-lg overflow-hidden">
                  {imageLoading[item.id] !== false && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                  )}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    onLoad={() => handleImageLoad(item.id)}
                    onError={() => handleImageError(item.id)}
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`} className="group block">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm xs:text-base line-clamp-1 xs:line-clamp-2">
                    {item.name}
                  </h3>
                </Link>
                <div className="text-sm xs:text-base sm:text-lg font-bold text-gray-900 mt-1 xs:mt-2">
                  {formatPrice(item.price)}
                </div>
                
                {/* Mobile-only quantity controls */}
                {isMobile && (
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-gray-100 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 py-1 min-w-8 text-center font-medium text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-100 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="text-sm font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Desktop quantity controls */}
              {!isMobile && (
                <div className="flex items-center space-x-3 xs:space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 xs:px-3 py-1 hover:bg-gray-100 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3 xs:h-4 xs:w-4" />
                    </button>
                    <span className="px-3 xs:px-4 py-1 min-w-10 xs:min-w-12 text-center font-medium text-sm xs:text-base">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 xs:px-3 py-1 hover:bg-gray-100 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3 xs:h-4 xs:w-4" />
                    </button>
                  </div>
                  <div className="text-sm xs:text-base sm:text-lg font-bold min-w-24 xs:min-w-28 sm:min-w-32 text-right">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 xs:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4 xs:h-5 xs:w-5" />
                  </button>
                </div>
              )}
              
              {/* Mobile-only delete button */}
              {isMobile && (
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="self-end p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-4 xs:p-5 sm:p-6 sticky top-4 xs:top-6">
            <h2 className="text-lg xs:text-xl font-bold mb-4 xs:mb-6">Order Summary</h2>
            
            <div className="space-y-3 xs:space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm xs:text-base">Subtotal</span>
                <span className="font-medium text-sm xs:text-base">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm xs:text-base">Tax (11%)</span>
                <span className="font-medium text-sm xs:text-base">
                  {formatPrice(tax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm xs:text-base">Shipping</span>
                <span className="font-medium text-sm xs:text-base">
                  {shipping === 0 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              
              <div className="border-t border-gray-200 pt-3 xs:pt-4">
                <div className="flex justify-between text-base xs:text-lg font-bold">
                  <span>Grand Total</span>
                  <span>
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className={`w-full py-2.5 xs:py-3 sm:py-3.5 text-white rounded-lg font-medium mt-4 xs:mt-6 transition-all duration-300 ${
                  user 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
                } flex items-center justify-center text-sm xs:text-base`}
              >
                {user ? (
                  <>
                    <svg className="h-4 w-4 xs:h-5 xs:w-5 mr-1.5 xs:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span className="hidden xs:inline">Proceed to Checkout</span>
                    <span className="xs:hidden">Checkout</span>
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4 xs:h-5 xs:w-5 mr-1.5 xs:mr-2" />
                    <span className="hidden xs:inline">Login to Checkout</span>
                    <span className="xs:hidden">Login</span>
                  </>
                )}
              </button>
              
              {!user && (
                <div className="mt-3 xs:mt-4 p-2 xs:p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-xs xs:text-sm text-amber-800 text-center">
                    Login to complete your purchase
                  </p>
                  <Link
                    to="/login"
                    state={{ from: '/checkout' }}
                    className="block text-center text-xs xs:text-sm font-medium text-amber-700 hover:text-amber-800 mt-1 xs:mt-2"
                  >
                    Login Now →
                  </Link>
                </div>
              )}
              
              <div className="mt-4 xs:mt-6 pt-4 xs:pt-6 border-t border-gray-200">
                <div className="flex flex-col xs:flex-row xs:items-center justify-center xs:space-x-4 space-y-2 xs:space-y-0 text-xs xs:text-sm text-gray-500">
                  <div className="flex items-center justify-center">
                    <svg className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-1.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <svg className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-1.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Fast delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile-only continue shopping button */}
          {isMobile && (
            <Link
              to="/products"
              className="block w-full mt-4 py-3 border-2 border-blue-600 text-blue-600 text-center rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Continue Shopping
            </Link>
          )}
        </div>
      </div>
      
      {/* Desktop-only continue shopping button */}
      {!isMobile && (
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <Link
            to="/products"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Continue Shopping
          </Link>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your cart?')) {
                cartItems.forEach(item => removeFromCart(item.id))
                toast.success('Cart cleared')
              }
            }}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  )
}

export default Cart