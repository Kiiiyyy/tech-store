// src/pages/customer/FlashSale.jsx
import { useState, useEffect, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { 
  Clock, 
  Tag, 
  CheckCircle,
  ShoppingCart,
  Star,
  Zap,
  AlertCircle
} from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import toast from 'react-hot-toast'
import { getProducts } from '../../data/products'

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="text-4xl xs:text-5xl sm:text-6xl mb-2 xs:mb-4 animate-pulse">🔥</div>
      <h2 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900">Loading Flash Sale...</h2>
    </div>
  </div>
)

const FlashSale = () => {
  const { addToCart } = useCart()
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30
  })
  const [activeTab, setActiveTab] = useState('all')
  const [flashSaleProducts, setFlashSaleProducts] = useState([])
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [imageLoading, setImageLoading] = useState({})

  // Initialize flash sale products
  useEffect(() => {
    const products = getProducts()
    const flashSaleData = products.map(product => ({
      ...product,
      originalPrice: product.price,
      discount: product.price > 10000000 ? 30 : 
                product.price > 5000000 ? 25 : 
                product.price > 2000000 ? 20 : 15,
      discountPrice: Math.floor(product.price * (1 - (product.price > 10000000 ? 0.3 : 
                  product.price > 5000000 ? 0.25 : 
                  product.price > 2000000 ? 0.2 : 0.15))),
      sold: Math.floor(Math.random() * 50) + 10,
      stock: Math.floor(Math.random() * 20) + 5
    }))
    setFlashSaleProducts(flashSaleData)
  }, [])

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Filter products by category
  const filteredProducts = activeTab === 'all' 
    ? flashSaleProducts 
    : flashSaleProducts.filter(p => p.category === activeTab)

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else {
          clearInterval(timer)
          return { hours: 0, minutes: 0, seconds: 0 }
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      price: product.discountPrice
    }, 1, true)
    toast.success(`${product.name} added to cart!`)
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

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time
  }

  const categories = [
    { id: 'all', name: 'All Deals', count: flashSaleProducts.length },
    { id: 'smartphone', name: 'Phones', count: flashSaleProducts.filter(p => p.category === 'smartphone').length },
    { id: 'laptop', name: 'Laptops', count: flashSaleProducts.filter(p => p.category === 'laptop').length },
    { id: 'gaming', name: 'Gaming', count: flashSaleProducts.filter(p => p.category === 'gaming').length },
    { id: 'accessories', name: 'Accessories', count: flashSaleProducts.filter(p => p.category === 'accessories').length },
  ]

  const handleImageLoad = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  const handleImageError = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  if (flashSaleProducts.length === 0) {
    return <LoadingFallback />
  }

  return (
    <div className="space-y-4 xs:space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8 text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="mb-4 xs:mb-6 lg:mb-0">
            <div className="flex items-center mb-2 xs:mb-4">
              <div className="text-2xl xs:text-3xl sm:text-4xl mr-2 xs:mr-3">🔥</div>
              <h1 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold">FLASH SALE</h1>
            </div>
            <p className="text-orange-100 text-sm xs:text-base sm:text-lg mb-3 xs:mb-4">
              Limited time offers! Up to 50% off on selected items
            </p>
            <div className="flex flex-col xs:flex-row xs:items-center space-y-3 xs:space-y-0 xs:space-x-3 sm:space-x-4">
              <div className="bg-white/20 backdrop-blur-sm px-3 xs:px-4 py-1.5 xs:py-2 rounded-lg">
                <div className="text-xl xs:text-2xl font-bold">
                  {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
                </div>
                <div className="text-xs opacity-90">Time Left</div>
              </div>
              <div className="text-xs xs:text-sm">
                <div className="flex items-center">
                  <Zap className="h-3 w-3 xs:h-4 xs:w-4 mr-1" />
                  <span>Lightning deals</span>
                </div>
                <div className="flex items-center mt-0.5 xs:mt-1">
                  <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 mr-1" />
                  <span>30-day return</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl xs:text-5xl sm:text-6xl font-bold mb-1 xs:mb-2">🔥</div>
            <div className="text-xs xs:text-sm bg-white/20 px-3 xs:px-4 py-0.5 xs:py-1 rounded-full">
              Limited Stock
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 xs:gap-3 sm:gap-4">
        {[
          { 
            value: flashSaleProducts.reduce((sum, p) => sum + p.sold, 0), 
            label: 'Items Sold', 
            color: 'text-red-600',
            icon: '🛒'
          },
          { 
            value: formatPrice(flashSaleProducts.reduce((sum, p) => sum + (p.originalPrice - p.discountPrice) * p.sold, 0)), 
            label: 'Total Savings', 
            color: 'text-green-600',
            icon: '💰'
          },
          { 
            value: '87%', 
            label: 'Claim Rate', 
            color: 'text-blue-600',
            icon: '🎯'
          },
          { 
            value: flashSaleProducts.filter(p => p.stock > 0).length, 
            label: 'Deals Available', 
            color: 'text-purple-600',
            icon: '🔥'
          }
        ].map((stat, index) => (
          <div key={index} className="bg-white p-2 xs:p-3 sm:p-4 rounded-lg xs:rounded-xl border text-center">
            <div className={`text-lg xs:text-xl sm:text-2xl font-bold ${stat.color} mb-1 xs:mb-2`}>
              {stat.value}
            </div>
            <div className="text-xs xs:text-sm text-gray-600 flex items-center justify-center">
              <span className="mr-1">{stat.icon}</span>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="bg-white rounded-lg xs:rounded-xl shadow p-3 xs:p-4 sm:p-6">
        <div className="flex flex-wrap gap-1.5 xs:gap-2 overflow-x-auto pb-2 -mb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 rounded-lg transition-all flex-shrink-0 ${
                activeTab === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="text-xs xs:text-sm">{isMobile && category.id !== 'all' ? category.name.split(' ')[0] : category.name}</span>
              <span className={`ml-1.5 xs:ml-2 px-1 xs:px-1.5 py-0.5 rounded text-[10px] xs:text-xs ${
                activeTab === category.id
                  ? 'bg-white/30'
                  : 'bg-gray-300'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
        
        {/* Warning */}
        <div className="mt-3 xs:mt-4 p-2 xs:p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start">
          <AlertCircle className="h-4 w-4 xs:h-5 xs:w-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-xs xs:text-sm text-yellow-800">
            Flash sale items are limited in quantity and time. Prices will increase once the sale ends or items sell out.
          </p>
        </div>
      </div>

     {/* Products Grid */}
      <Suspense fallback={<LoadingFallback />}>
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 xs:gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg xs:rounded-xl shadow-lg border border-orange-100 overflow-hidden group hover:shadow-xl transition-shadow duration-300 relative">
              {/* Discount Badge - Di paling atas */}
              <div className="absolute top-2 xs:top-3 sm:top-4 left-2 xs:left-3 sm:left-4 z-20">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 xs:px-3 py-1 xs:py-1.5 rounded-lg shadow-lg">
                  <div className="text-sm xs:text-base sm:text-lg font-bold">{product.discount}% OFF</div>
                  <div className="text-[10px] xs:text-xs">FLASH DEAL</div>
                </div>
              </div>
          
              {/* Progress Bar - Di paling atas sebelah kanan */}
              <div className="absolute top-2 xs:top-3 sm:top-4 right-2 xs:right-3 sm:right-4 z-20">
                <div className="bg-white/90 backdrop-blur-sm px-2 xs:px-3 py-1 xs:py-1.5 rounded-lg shadow">
                  <div className="text-[10px] xs:text-xs text-gray-600">Sold: {product.sold}/{product.sold + product.stock}</div>
                  <div className="w-16 xs:w-20 sm:w-24 h-1 xs:h-1.5 bg-gray-200 rounded-full overflow-hidden mt-0.5 xs:mt-1">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                      style={{ width: `${(product.sold / (product.sold + product.stock)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
          
              {/* Product Image */}
              <div className="relative h-40 xs:h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                {imageLoading[product.id] !== false && (
                  <div className="absolute inset-0 bg-gray-200 animate-pulse z-10"></div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 relative z-0"
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(product.id)}
                  onError={() => handleImageError(product.id)}
                />
              </div>
              
              {/* Product Info */}
              <div className="p-3 xs:p-4 sm:p-5 relative z-0">
                {/* Category */}
                <div className="flex items-center text-xs xs:text-sm text-gray-500 mb-1 xs:mb-2">
                  <Tag className="h-3 w-3 xs:h-4 xs:w-4 mr-1 flex-shrink-0" />
                  <span className="capitalize truncate">{product.category}</span>
                </div>
              
                {/* Name */}
                <h3 className="font-bold text-gray-900 text-sm xs:text-base sm:text-lg mb-1 xs:mb-2 line-clamp-2 min-h-[2.5em]">
                  {product.name}
                </h3>
              
                {/* Rating */}
                <div className="flex items-center mb-2 xs:mb-3">
                  <div className="flex text-yellow-400 mr-1 xs:mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 xs:h-4 xs:w-4 ${
                          i < Math.floor(product.rating) ? 'fill-current' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs xs:text-sm text-gray-600">({product.reviews})</span>
                </div>
                  
                {/* Price */}
                <div className="mb-3 xs:mb-4">
                  <div className="flex items-baseline flex-wrap">
                    <div className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 truncate">
                      {formatPrice(product.discountPrice)}
                    </div>
                    <div className="ml-1 xs:ml-2 text-xs xs:text-sm text-gray-500 line-through truncate">
                      {formatPrice(product.originalPrice)}
                    </div>
                  </div>
                  <div className="text-xs xs:text-sm text-green-600 font-medium truncate">
                    Save {formatPrice(product.originalPrice - product.discountPrice)}
                  </div>
                </div>
                  
                {/* Stock Info */}
                <div className="mb-3 xs:mb-4">
                  <div className="flex items-center justify-between text-xs xs:text-sm">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 xs:h-4 xs:w-4 text-orange-500 mr-1" />
                      <span className="font-medium truncate">Limited Stock</span>
                    </div>
                    <span className={`px-1.5 xs:px-2 py-0.5 xs:py-1 rounded text-[10px] xs:text-xs font-medium flex-shrink-0 ml-1 ${
                      product.stock > 5 ? 'bg-green-100 text-green-800' : 
                      product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 5 ? `${product.stock} left` : 
                       product.stock > 0 ? `Only ${product.stock} left!` : 
                       'Sold Out'}
                    </span>
                  </div>
                </div>
                  
                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  className={`w-full py-2 xs:py-2.5 sm:py-3 rounded-lg font-medium flex items-center justify-center transition-all text-xs xs:text-sm relative z-10 ${
                    product.stock > 0
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 active:scale-95'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 mr-1 xs:mr-2" />
                  {product.stock > 0 ? 'Add to Cart' : 'Sold Out'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Suspense>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <div className="text-4xl mb-4">😔</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No deals available</h3>
          <p className="text-gray-600 mb-6">Check back later for flash sale items in this category</p>
          <button
            onClick={() => setActiveTab('all')}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all"
          >
            View All Deals
          </button>
        </div>
      )}

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg xs:rounded-xl sm:rounded-2xl p-4 xs:p-6 sm:p-8">
        <h2 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-4 xs:mb-6 text-center">
          Flash Sale Tips
        </h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-6">
          {[
            { icon: '⚡', title: 'Act Fast', desc: 'Flash sale items sell out quickly. Add to cart immediately if you\'re interested.' },
            { icon: '🛒', title: 'Checkout Quickly', desc: 'Items in cart aren\'t reserved. Complete checkout to secure your deal.' },
            { icon: '🔔', title: 'Set Alerts', desc: 'Enable notifications to get alerts for upcoming flash sales.' }
          ].map((tip, index) => (
            <div key={index} className="bg-white p-3 xs:p-4 sm:p-6 rounded-lg xs:rounded-xl shadow hover:shadow-md transition-shadow">
              <div className="text-2xl xs:text-3xl mb-2 xs:mb-4">{tip.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1 xs:mb-2 text-sm xs:text-base sm:text-lg">{tip.title}</h3>
              <p className="text-gray-600 text-xs xs:text-sm">
                {tip.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center bg-gradient-to-r from-orange-50 to-red-50 p-4 xs:p-6 sm:p-8 rounded-lg xs:rounded-xl sm:rounded-2xl">
        <div className="text-3xl xs:text-4xl sm:text-5xl mb-2 xs:mb-4">🎉</div>
        <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 mb-2 xs:mb-3">
          Don't Miss Out on Amazing Deals!
        </h3>
        <p className="text-gray-600 mb-4 xs:mb-6 max-w-2xl mx-auto text-xs xs:text-sm">
          Subscribe to our newsletter and be the first to know about upcoming flash sales,
          exclusive discounts, and special promotions.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 xs:gap-3 justify-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-4 xs:px-5 sm:px-6 py-2 xs:py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all text-xs xs:text-sm"
          >
            Browse All Products
          </Link>
          <button
            onClick={() => toast.success('Subscribed to newsletter!')}
            className="inline-flex items-center justify-center px-4 xs:px-5 sm:px-6 py-2 xs:py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all text-xs xs:text-sm"
          >
            Subscribe for Updates
          </button>
        </div>
      </div>
    </div>
  )
}

export default FlashSale