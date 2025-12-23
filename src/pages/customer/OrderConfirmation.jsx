// src/pages/customer/OrderConfirmation.jsx
import { useEffect, useState, lazy, Suspense } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { CheckCircle, Package, Home, ShoppingBag, Clock, MapPin } from 'lucide-react'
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

// Lazy load image component
const LazyImage = lazy(() => Promise.resolve({
  default: ({ src, alt, className }) => (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  )
}))

const OrderConfirmation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const orderData = location.state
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

  useEffect(() => {
    // Redirect jika tidak ada data order
    if (!orderData) {
      toast.error('No order data found')
      navigate('/')
    } else {
      setIsLoading(false)
    }
  }, [orderData, navigate])

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Redirecting...</p>
        </div>
      </div>
    )
  }

  // Format price function
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: price >= 1000000 ? 'compact' : 'standard',
      minimumFractionDigits: 0,
      maximumFractionDigits: price >= 1000000 ? 1 : 0
    }).format(price)
  }

  // Generate estimated delivery date (3-5 business days)
  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + 3)
  const deliveryDateStr = isMobile 
    ? deliveryDate.toLocaleDateString('id-ID', {
        month: 'short',
        day: 'numeric'
      })
    : deliveryDate.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })

  // Order tracking number (simulated)
  const trackingNumber = `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

  // Payment instructions based on method
  const paymentInstructions = orderData.paymentMethod === 'transfer' 
    ? {
        title: 'Bank Transfer',
        steps: isMobile ? [
          'Transfer to BCA: 1234567890',
          `Amount: ${formatPrice(orderData.amount)}`,
          `Include ID: ${orderData.orderId}`
        ] : [
          'Transfer to BCA: 1234567890 (PT TechStore Indonesia)',
          'Mandiri: 0987654321',
          'BNI: 1357924680',
          `Total Amount: ${formatPrice(orderData.amount)}`,
          `Include Order ID: ${orderData.orderId} in transfer description`
        ]
      }
    : {
        title: 'Cash on Delivery (COD)',
        steps: isMobile ? [
          'Pay when package arrives',
          'Have exact amount ready',
          'Driver will contact you'
        ] : [
          'Pay when the package arrives',
          'Have exact amount ready',
          'Additional COD fee may apply',
          'Driver will contact you before delivery'
        ]
      }

  // Calculate order breakdown
  const subtotal = orderData.amount * 0.89
  const tax = orderData.amount * 0.11
  const shipping = orderData.amount > 500000 ? 0 : 25000

  return (
    <div className="min-h-screen bg-gray-50 py-4 xs:py-6 sm:py-8">
      <div className="max-w-4xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-4 xs:mb-6 sm:mb-8">
          <div className="flex justify-center mb-2 xs:mb-3 sm:mb-4">
            <div className="rounded-full bg-green-100 p-2 xs:p-3 sm:p-4">
              <CheckCircle className="h-10 w-10 xs:h-12 xs:w-12 sm:h-16 sm:w-16 text-green-600" />
            </div>
          </div>
          <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900 mb-1 xs:mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 text-sm xs:text-base mb-1">
            Thank you, {orderData.customerName}!
          </p>
          <p className="text-gray-600 text-xs xs:text-sm">
            We've sent a confirmation email with your order details.
          </p>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg overflow-hidden mb-4 xs:mb-6 sm:mb-8">
          {/* Order ID Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3 xs:p-4 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-base xs:text-lg sm:text-xl font-bold truncate">
                  Order #{orderData.orderId}
                </h2>
                <p className="text-blue-100 text-xs xs:text-sm">
                  Placed on {new Date().toLocaleDateString('id-ID', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
              <div className="mt-2 xs:mt-3 sm:mt-4 md:mt-0">
                <span className="inline-flex items-center px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 sm:py-2 bg-white/20 rounded-full text-xs xs:text-sm">
                  <Clock className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-2" />
                  Processing
                </span>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="p-3 xs:p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xs:gap-6 sm:gap-8">
              {/* Delivery Info */}
              <div className="space-y-4 xs:space-y-6">
                <div>
                  <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-gray-900 mb-2 xs:mb-3 sm:mb-4 flex items-center">
                    <Package className="h-4 w-4 xs:h-5 xs:w-5 mr-1 xs:mr-2 text-blue-600" />
                    Delivery Information
                  </h3>
                  <div className="space-y-2 xs:space-y-3">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 xs:h-5 xs:w-5 text-gray-400 mr-2 xs:mr-3 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm xs:text-base truncate">{orderData.customerName}</p>
                        <p className="text-gray-600 text-xs xs:text-sm line-clamp-2">{orderData.address}</p>
                        <p className="text-gray-500 text-xs mt-1">
                          📱 {orderData.phone || 'Not provided'}
                        </p>
                        <p className="text-gray-500 text-xs">
                          ✉️ {orderData.email || 'Not provided'}
                        </p>
                      </div>
                    </div>
                    <div className="border-t pt-2 xs:pt-3 sm:pt-4">
                      <div className="flex items-center justify-between mb-1 xs:mb-2">
                        <span className="text-gray-600 text-xs xs:text-sm">Estimated Delivery</span>
                        <span className="font-semibold text-blue-600 text-xs xs:text-sm truncate ml-2">{deliveryDateStr}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-xs xs:text-sm">Tracking Number</span>
                        <span className="font-mono font-medium text-xs xs:text-sm truncate ml-2">{trackingNumber}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shipping Progress */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2 xs:mb-3 text-sm xs:text-base">Shipping Progress</h4>
                  <div className="space-y-2 xs:space-y-3 sm:space-y-4">
                    {[
                      { status: 'Order Placed', completed: true, time: 'Just now' },
                      { status: 'Processing', completed: true, time: 'Next 24h' },
                      { status: 'Shipped', completed: false, time: deliveryDateStr },
                      { status: 'Delivered', completed: false, time: 'Estimated' }
                    ].map((step, index) => (
                      <div key={step.status} className="flex items-center">
                        <div className={`flex-shrink-0 w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs xs:text-sm ${
                          step.completed 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          {step.completed ? '✓' : index + 1}
                        </div>
                        <div className="ml-2 xs:ml-3 sm:ml-4 min-w-0">
                          <p className={`font-medium text-xs xs:text-sm ${
                            step.completed ? 'text-green-600' : 'text-gray-600'
                          } truncate`}>
                            {step.status}
                          </p>
                          <p className="text-xs text-gray-500 truncate">{step.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Payment & Total */}
              <div className="space-y-4 xs:space-y-6">
                {/* Payment Method */}
                <div>
                  <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
                    Payment Method
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-2 xs:p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-2 xs:mb-3">
                      <span className="font-medium text-xs xs:text-sm truncate">
                        {orderData.paymentMethod === 'transfer' ? 'Bank Transfer' : 'Cash on Delivery'}
                      </span>
                      <span className={`px-2 xs:px-3 py-0.5 xs:py-1 rounded-full text-xs font-medium flex-shrink-0 ml-1 ${
                        orderData.paymentMethod === 'transfer' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {orderData.paymentMethod === 'transfer' ? 'Awaiting Payment' : 'Pay on Delivery'}
                      </span>
                    </div>
                    
                    <div className="space-y-1 xs:space-y-2">
                      {paymentInstructions.steps.map((step, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-1 h-1 xs:w-1.5 xs:h-1.5 bg-blue-500 rounded-full mt-1.5 xs:mt-2 mr-2"></div>
                          <p className="text-xs xs:text-sm text-gray-600">{step}</p>
                        </div>
                      ))}
                    </div>
                    
                    {orderData.paymentMethod === 'transfer' && (
                      <div className="mt-2 xs:mt-3 sm:mt-4 p-2 xs:p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-xs xs:text-sm text-blue-700 font-medium mb-1">
                          ⚠️ Important:
                        </p>
                        <p className="text-xs text-blue-600">
                          Complete payment within 24 hours to avoid cancellation.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Total */}
                <div>
                  <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-gray-900 mb-2 xs:mb-3 sm:mb-4">
                    Order Summary
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-2 xs:p-3 sm:p-4 space-y-1.5 xs:space-y-2 sm:space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-xs xs:text-sm">Subtotal</span>
                      <span className="text-xs xs:text-sm">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-xs xs:text-sm">Tax (11%)</span>
                      <span className="text-xs xs:text-sm">
                        {formatPrice(tax)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-xs xs:text-sm">Shipping</span>
                      <span className="text-green-600 font-medium text-xs xs:text-sm">
                        {orderData.amount > 500000 ? 'FREE' : 'Rp 25,000'}
                      </span>
                    </div>
                    <div className="border-t pt-1.5 xs:pt-2 sm:pt-3">
                      <div className="flex justify-between text-sm xs:text-base sm:text-lg font-bold">
                        <span>Total Amount</span>
                        <span className="text-blue-600">
                          {formatPrice(orderData.amount)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Need Help */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 xs:p-3 sm:p-4">
                  <h4 className="font-medium text-blue-800 mb-1 xs:mb-2 text-xs xs:text-sm">
                    Need Help?
                  </h4>
                  <p className="text-xs xs:text-sm text-blue-700 mb-2 xs:mb-3">
                    Our customer service team is here to assist you.
                  </p>
                  <div className="space-y-1 xs:space-y-2">
                    <a href="mailto:support@techstore.com" className="flex items-center text-xs xs:text-sm text-blue-600 hover:text-blue-800 truncate">
                      ✉️ support@techstore.com
                    </a>
                    <div className="flex items-center text-xs xs:text-sm text-blue-600">
                      📞 1500-123
                    </div>
                    <p className="text-xs text-blue-600 mt-2">
                      Response time: 9 AM - 5 PM, Monday to Friday
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 xs:gap-3 sm:gap-4 mb-4 xs:mb-6 sm:mb-8">
          <Link
            to="/"
            className="flex flex-col items-center p-3 xs:p-4 sm:p-6 bg-white rounded-lg xs:rounded-xl shadow hover:shadow-md transition-shadow"
          >
            <Home className="h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 text-blue-600 mb-2 xs:mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1 xs:mb-2 text-xs xs:text-sm sm:text-base text-center">Continue Shopping</h3>
            <p className="text-gray-600 text-center text-xs xs:text-sm line-clamp-2">
              Browse more products and discover great deals
            </p>
          </Link>
          
          <Link
            to="/products"
            className="flex flex-col items-center p-3 xs:p-4 sm:p-6 bg-white rounded-lg xs:rounded-xl shadow hover:shadow-md transition-shadow"
          >
            <ShoppingBag className="h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 text-green-600 mb-2 xs:mb-3" />
            <h3 className="font-semibold text-gray-900 mb-1 xs:mb-2 text-xs xs:text-sm sm:text-base text-center">Shop More</h3>
            <p className="text-gray-600 text-center text-xs xs:text-sm line-clamp-2">
              Check out our latest products and flash sales
            </p>
          </Link>
          
          <button
            onClick={() => window.print()}
            className="flex flex-col items-center p-3 xs:p-4 sm:p-6 bg-white rounded-lg xs:rounded-xl shadow hover:shadow-md transition-shadow"
          >
            <Suspense fallback={<div className="h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 mb-2 xs:mb-3 bg-gray-200 animate-pulse rounded"></div>}>
              <svg className="h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 text-purple-600 mb-2 xs:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </Suspense>
            <h3 className="font-semibold text-gray-900 mb-1 xs:mb-2 text-xs xs:text-sm sm:text-base text-center">Print Receipt</h3>
            <p className="text-gray-600 text-center text-xs xs:text-sm line-clamp-2">
              Save a copy of your order confirmation
            </p>
          </button>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg xs:rounded-xl p-3 xs:p-4 sm:p-6">
          <h3 className="font-semibold text-yellow-800 mb-2 xs:mb-3 text-sm xs:text-base flex items-center">
            <svg className="h-4 w-4 xs:h-5 xs:w-5 mr-1 xs:mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Important Information
          </h3>
          <ul className="space-y-1 xs:space-y-2 text-xs xs:text-sm text-yellow-700">
            {[
              'Order updates will be sent via email and SMS',
              'Please ensure your shipping address is correct',
              'For bank transfers, save your transfer receipt',
              'Returns available within 7 days of delivery',
              'Track order status in your account dashboard'
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-1 xs:mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer CTA */}
        <div className="mt-4 xs:mt-6 sm:mt-8 text-center">
          <p className="text-gray-600 mb-3 xs:mb-4 sm:mb-6 text-xs xs:text-sm">
            Thank you for choosing TechStore! We're processing your order now.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 xs:gap-3 sm:gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-3 xs:px-4 sm:px-6 py-2 xs:py-2.5 sm:py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors text-xs xs:text-sm"
            >
              <Home className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 mr-1 xs:mr-2" />
              Back to Home
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-3 xs:px-4 sm:px-6 py-2 xs:py-2.5 sm:py-3 bg-white text-blue-600 font-medium rounded-lg border border-blue-600 hover:bg-blue-50 transition-colors text-xs xs:text-sm"
            >
              <ShoppingBag className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 mr-1 xs:mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation