// src/pages/customer/Checkout.jsx
import { useState, useEffect, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { addOrder } from '../../data/orders'
import toast from 'react-hot-toast'

// Loading fallback component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
)

const Checkout = () => {
  const navigate = useNavigate()
  const { cartItems, subtotal, clearCart, getCartItemsDetails } = useCart()
  const { user, updateUserProfile } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    paymentMethod: 'transfer'
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [isLoading, setIsLoading] = useState(true)

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Redirect jika belum login
  useEffect(() => {
    if (!user) {
      toast.error('Please login first to checkout')
      navigate('/login', { 
        state: { 
          from: '/checkout',
          message: 'Please login to complete your purchase' 
        }
      })
    } else {
      // Pre-fill user data if available
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName || user.username || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address ? user.address.split(',')[0]?.trim() || '' : '',
        city: user.address ? user.address.split(',')[1]?.trim() || '' : ''
      }))
      setIsLoading(false)
    }
  }, [user, navigate])

  // Redirect jika cart kosong
  useEffect(() => {
    if (cartItems.length === 0 && user) {
      navigate('/cart')
    }
  }, [cartItems, user, navigate])

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    } else if (formData.address.length < 10) {
      newErrors.address = 'Address must be at least 10 characters'
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9+\-\s()]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('Please login first')
      return
    }
    
    if (cartItems.length === 0) {
      toast.error('Your cart is empty')
      navigate('/products')
      return
    }
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Calculate grand total
      const tax = subtotal * 0.11
      const shipping = subtotal > 500000 ? 0 : 25000
      const grandTotal = subtotal + tax + shipping
      
      // Save order to localStorage
      const orderData = {
        id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        customer: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: `${formData.address}, ${formData.city}`,
        amount: grandTotal,
        paymentMethod: formData.paymentMethod,
        userId: user.id,
        username: user.username,
        items: getCartItemsDetails(),
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        createdAt: new Date().toISOString()
      }
      
      console.log('Saving order:', orderData)
      
      const newOrder = addOrder(orderData)
      console.log('Order saved:', newOrder)
      
      // Update user profile with shipping info if needed
      if (user.role === 'customer') {
        try {
          const result = updateUserProfile({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: `${formData.address}, ${formData.city}`
          })
          
          if (!result.success) {
            console.warn('Profile update warning:', result.message)
            // Continue with order placement even if profile update fails
          }
        } catch (updateError) {
          console.warn('Failed to update user profile:', updateError)
          // Continue with order placement
        }
      }
      
      toast.success(`Order placed successfully! Your order ID: ${newOrder.id}`, {
        duration: 5000,
        icon: '🎉'
      })
      
      // Clear cart
      clearCart()
      
      // Redirect to order confirmation
      setTimeout(() => {
        navigate('/order-confirmation', { 
          state: { 
            orderId: newOrder.id,
            customerName: formData.fullName,
            amount: grandTotal,
            paymentMethod: formData.paymentMethod,
            address: `${formData.address}, ${formData.city}`,
            phone: formData.phone,
            email: formData.email,
            estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID')
          }
        })
      }, 1500)
      
    } catch (error) {
      console.error('Checkout error details:', error)
      toast.error('Failed to place order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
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

  const tax = subtotal * 0.11
  const shipping = subtotal > 500000 ? 0 : 25000
  const grandTotal = subtotal + tax + shipping

  // Show loading if checking auth
  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 xs:space-y-6 sm:space-y-8">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 xs:gap-4">
        <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">Checkout</h1>
        <div className="flex items-center text-xs xs:text-sm text-green-600 bg-green-50 px-2 xs:px-3 py-1 xs:py-1.5 rounded-full">
          <svg className="w-3 h-3 xs:w-4 xs:h-4 mr-1 xs:mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="truncate max-w-[150px] xs:max-w-none">
            Logged in as: {user.username}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xs:gap-6 sm:gap-8">
        {/* Order Summary */}
        <div className="space-y-4 xs:space-y-6">
          <h2 className="text-lg xs:text-xl font-bold">Order Summary</h2>
          
          <div className="bg-white rounded-lg shadow p-4 xs:p-5 sm:p-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-6 xs:py-8">
                <p className="text-gray-500">Your cart is empty</p>
                <button
                  onClick={() => navigate('/products')}
                  className="mt-4 text-blue-600 hover:text-blue-800 text-sm xs:text-base"
                >
                  Browse Products →
                </button>
              </div>
            ) : (
              <>
                <div className="max-h-60 xs:max-h-80 overflow-y-auto pr-2 -mr-2">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-2 xs:py-3 border-b last:border-b-0">
                      <div className="flex items-center min-w-0">
                        <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-md flex items-center justify-center mr-2 xs:mr-3 sm:mr-4 flex-shrink-0">
                          {item.image ? (
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-6 h-6 xs:w-8 xs:h-8 sm:w-10 sm:h-10 object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div className="text-gray-400 text-xs">IMG</div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-sm xs:text-base truncate">{item.name}</div>
                          <div className="text-xs xs:text-sm text-gray-600">
                            {item.quantity} × {formatPrice(item.price)}
                          </div>
                        </div>
                      </div>
                      <div className="font-medium text-sm xs:text-base flex-shrink-0 ml-2">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2 xs:space-y-3 mt-4 xs:mt-6">
                  <div className="flex justify-between text-sm xs:text-base">
                    <span className="text-gray-600">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm xs:text-base">
                    <span className="text-gray-600">Tax (11%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-sm xs:text-base">
                    <span className="text-gray-600">Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-green-600 font-medium">FREE</span>
                      ) : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base xs:text-lg font-bold border-t pt-3 xs:pt-4">
                    <span>Total</span>
                    <span className="text-blue-600">{formatPrice(grandTotal)}</span>
                  </div>
                  
                  {shipping > 0 && subtotal < 500000 && (
                    <div className="text-xs xs:text-sm text-gray-600 bg-blue-50 p-2 xs:p-3 rounded-lg mt-2">
                      <span className="font-medium">Free shipping on orders over Rp 500.000</span>
                      <div className="mt-0.5 xs:mt-1">
                        Add {formatPrice(500000 - subtotal)} more for free shipping
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
          
          {/* Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 xs:p-4">
            <div className="flex items-start">
              <svg className="w-4 h-4 xs:w-5 xs:h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-medium text-blue-800 text-sm xs:text-base">Secure Checkout</h4>
                <p className="text-xs xs:text-sm text-blue-700 mt-0.5 xs:mt-1">
                  Your personal and payment information is encrypted and secure. We never store your payment details.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="space-y-4 xs:space-y-6">
          <h2 className="text-lg xs:text-xl font-bold">Shipping Information</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 xs:space-y-6">
            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                  errors.fullName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="mt-0.5 xs:mt-1 text-xs xs:text-sm text-red-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-0.5 xs:mt-1 text-xs xs:text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                  errors.phone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="081234567890"
              />
              {errors.phone && (
                <p className="mt-0.5 xs:mt-1 text-xs xs:text-sm text-red-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your city"
              />
              {errors.city && (
                <p className="mt-0.5 xs:mt-1 text-xs xs:text-sm text-red-600">{errors.city}</p>
              )}
            </div>

            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                Shipping Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={isMobile ? 2 : 3}
                className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                  errors.address ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your complete shipping address"
              />
              {errors.address && (
                <p className="mt-0.5 xs:mt-1 text-xs xs:text-sm text-red-600">{errors.address}</p>
              )}
            </div>

            <div>
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-2 xs:mb-4">
                Payment Method *
              </label>
              <div className="space-y-2 xs:space-y-3">
                <label className="flex items-start space-x-2 xs:space-x-3 p-3 xs:p-4 border rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer"
                    checked={formData.paymentMethod === 'transfer'}
                    onChange={handleInputChange}
                    className="h-3 w-3 xs:h-4 xs:w-4 text-blue-600 mt-0.5 xs:mt-1 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-medium text-sm xs:text-base">Bank Transfer</span>
                    <p className="text-xs xs:text-sm text-gray-600 mt-0.5 xs:mt-1">
                      Transfer to BCA: 1234567890 (PT TechStore)
                    </p>
                    <p className="text-xs text-gray-500 mt-1 xs:mt-2">
                      Include order ID in transfer description
                    </p>
                  </div>
                </label>
                <label className="flex items-start space-x-2 xs:space-x-3 p-3 xs:p-4 border rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                    className="h-3 w-3 xs:h-4 xs:w-4 text-blue-600 mt-0.5 xs:mt-1 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-medium text-sm xs:text-base">Cash on Delivery (COD)</span>
                    <p className="text-xs xs:text-sm text-gray-600 mt-0.5 xs:mt-1">
                      Pay when package arrives
                    </p>
                    <p className="text-xs text-gray-500 mt-1 xs:mt-2">
                      Available in selected areas
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className="border-t pt-4 xs:pt-6">
              <button
                type="submit"
                disabled={isSubmitting || cartItems.length === 0}
                className={`w-full py-2.5 xs:py-3 rounded-lg font-medium transition-colors text-sm xs:text-base ${
                  isSubmitting || cartItems.length === 0
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 xs:h-5 xs:w-5 border-b-2 border-white mr-1 xs:mr-2"></div>
                    Processing Order...
                  </div>
                ) : cartItems.length === 0 ? (
                  'Cart is Empty'
                ) : (
                  <div className="flex items-center justify-center">
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 mr-1 xs:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="hidden xs:inline">
                      Place Order - {formatPrice(grandTotal)}
                    </span>
                    <span className="xs:hidden">
                      Order - {formatPrice(grandTotal)}
                    </span>
                  </div>
                )}
              </button>
              
              <p className="text-xs xs:text-sm text-gray-600 text-center mt-3 xs:mt-4">
                By placing your order, you agree to our 
                <a href="#" className="text-blue-600 hover:underline mx-1">Terms</a> and 
                <a href="#" className="text-blue-600 hover:underline ml-1">Privacy</a>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile-only back button */}
      {isMobile && (
        <button
          onClick={() => navigate('/cart')}
          className="w-full mt-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
        >
          ← Back to Cart
        </button>
      )}

      {/* Desktop-only footer links */}
      {!isMobile && (
        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <button
            onClick={() => navigate('/cart')}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            ← Back to Cart
          </button>
          <div className="flex space-x-4 text-sm text-gray-600">
            <a href="#" className="hover:text-blue-600">Refund Policy</a>
            <a href="#" className="hover:text-blue-600">Shipping Policy</a>
            <a href="#" className="hover:text-blue-600">Contact Us</a>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout