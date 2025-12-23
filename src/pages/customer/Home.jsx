// src/pages/customer/Home.jsx
import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Star, 
  Shield, 
  Truck, 
  Package, 
  ShoppingCart,
  Clock,
  Tag,
  Zap,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Award
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import { getProducts, getFeaturedProducts } from '../../data/products'

// Lazy load ProductCard untuk performance yang lebih baik
const ProductCard = lazy(() => import('../../components/customer/ProductCard'))

const Home = () => {
  const { user } = useAuth()
  const { totalItems } = useCart()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [flashSaleProducts, setFlashSaleProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [isAutoPlaying] = useState(true)
  const slideInterval = useRef(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  // Load products data
  useEffect(() => {
    const loadProductsData = () => {
      // Get all products
      const allProducts = getProducts()
      
      // Featured Products
      const featured = getFeaturedProducts()
      setFeaturedProducts(featured.slice(0, 4))
      
      // New Arrivals (sort by createdAt or ID)
      const arrivals = [...allProducts]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0) || b.id - a.id)
        .slice(0, 4)
        .map(product => ({
          ...product,
          isNew: true
        }))
      setNewArrivals(arrivals)
      
      // Flash Sale Products
      const flashProducts = allProducts
        .filter(p => p.price > 5000000)
        .slice(0, 4)
        .map(product => {
          const discount = product.price > 15000000 ? 35 : 
                          product.price > 10000000 ? 30 : 
                          product.price > 5000000 ? 25 : 20
          const discountPrice = Math.floor(product.price * (1 - discount/100))
          return {
            ...product,
            discount,
            discountPrice,
            originalPrice: product.price,
            isFlashSale: true
          }
        })
      setFlashSaleProducts(flashProducts)
      
      // Save flash sale to localStorage
      localStorage.setItem('flash_sale_products', JSON.stringify(flashProducts))
      
      // Get categories
      const categoryCounts = {}
      allProducts.forEach(product => {
        categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1
      })
      
      const categoriesList = [
        { name: 'Laptops', icon: '💻', count: categoryCounts.laptop || 0, id: 'laptop', color: 'bg-blue-100 text-blue-600' },
        { name: 'Phones', icon: '📱', count: categoryCounts.smartphone || 0, id: 'smartphone', color: 'bg-green-100 text-green-600' },
        { name: 'Tablets', icon: '📟', count: categoryCounts.tablet || 0, id: 'tablet', color: 'bg-purple-100 text-purple-600' },
        { name: 'Gaming', icon: '🎮', count: categoryCounts.gaming || 0, id: 'gaming', color: 'bg-red-100 text-red-600' },
        { name: 'Audio', icon: '🎧', count: categoryCounts.accessories || 0, id: 'accessories', color: 'bg-yellow-100 text-yellow-600' },
        { name: 'Wearables', icon: '⌚', count: categoryCounts.wearable || 0, id: 'wearable', color: 'bg-pink-100 text-pink-600' }
      ].filter(cat => cat.count > 0)
      
      setCategories(categoriesList.slice(0, 6))
    }
    
    loadProductsData()
  }, [])

  // Responsive handling
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Hero Slides Data - Optimized images based on device
  const heroSlides = [
    {
      id: 1,
      title: "New Tech Arrivals",
      description: "Experience the latest tech innovations and cutting-edge gadgets",
      image: `https://images.unsplash.com/photo-1498049794561-7780e7231661?w=${isMobile ? 800 : 1200}&h=${isMobile ? 400 : 600}&fit=crop`,
      color: "from-blue-600 to-purple-600",
      buttonText: "Explore Now",
      link: "/products"
    },
    {
      id: 2,
      title: "Flash Sale! 35% OFF",
      description: "Limited time offers on premium tech. Hurry before stock runs out!",
      image: `https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=${isMobile ? 800 : 1200}&h=${isMobile ? 400 : 600}&fit=crop`,
      color: "from-orange-500 to-red-500",
      buttonText: "Shop Deals",
      link: "/flash-sale"
    },
    {
      id: 3,
      title: "Premium Collection",
      description: "High-performance laptops, smartphones, and smart accessories",
      image: `https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=${isMobile ? 800 : 1200}&h=${isMobile ? 400 : 600}&fit=crop`,
      color: "from-emerald-500 to-teal-600",
      buttonText: "Browse All",
      link: "/products?category=laptop"
    }
  ]

  // Auto Slide Functionality
  useEffect(() => {
    if (isAutoPlaying) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }

    return () => {
      if (slideInterval.current) {
        clearInterval(slideInterval.current)
      }
    }
  }, [heroSlides.length, isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    if (slideInterval.current) {
      clearInterval(slideInterval.current)
    }
    if (isAutoPlaying) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }, 5000)
    }
  }

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: price >= 1000000 ? 'compact' : 'standard',
      minimumFractionDigits: 0,
    }).format(price)
  }

  // Loading fallback untuk lazy components
  const LoadingFallback = () => (
    <div className="bg-white rounded-xl shadow p-8 text-center">
      <div className="animate-pulse">
        <div className="h-6 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded"></div>
      </div>
    </div>
  )

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Hero Auto Slide Section */}
      <section className="relative rounded-xl lg:rounded-2xl overflow-hidden h-[250px] xs:h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px]">
        {/* Slides */}
        <div className="relative h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Background Image dengan lazy loading */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-80`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center px-4 xs:px-6 sm:px-8 lg:px-12">
                <div className="max-w-7xl w-full">
                  <div className="max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl">
                    <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 lg:mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xs xs:text-sm sm:text-base lg:text-lg xl:text-xl text-white/90 mb-4 sm:mb-6 lg:mb-8 line-clamp-2 xs:line-clamp-none">
                      {slide.description}
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      <Link
                        to={slide.link}
                        className="inline-flex items-center px-3 xs:px-4 sm:px-6 py-1.5 xs:py-2 sm:py-3 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-colors text-xs xs:text-sm sm:text-base whitespace-nowrap"
                      >
                        {slide.buttonText}
                        <ArrowRight className="ml-1 xs:ml-2 h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows - Hide on very small screens */}
        <button
          onClick={prevSlide}
          className="hidden xs:flex absolute left-2 xs:left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1 xs:p-2 rounded-full z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden xs:flex absolute right-2 xs:right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1 xs:p-2 rounded-full z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-2 xs:bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-1 xs:space-x-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-4 xs:w-6 sm:w-8 h-1 xs:h-2 bg-white shadow-lg' 
                  : 'w-1 xs:w-2 h-1 xs:h-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-2 xs:bottom-3 sm:bottom-4 lg:bottom-6 right-2 xs:right-4 text-white text-[10px] xs:text-xs sm:text-sm bg-black/30 backdrop-blur-sm px-1.5 xs:px-2 sm:px-3 py-0.5 xs:py-1 rounded-full z-20">
          {currentSlide + 1} / {heroSlides.length}
        </div>
      </section>

      {/* Quick Stats - Only for logged in users */}
      {user && (
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-2 sm:gap-4">
          {[
            { count: totalItems, label: 'In Cart', icon: ShoppingCart, color: 'blue' },
            { count: getProducts().length, label: 'Products', icon: Package, color: 'green' },
            { count: 0, label: 'Orders', icon: ShoppingBag, color: 'purple' },
            { count: featuredProducts.length, label: 'Featured', icon: Award, color: 'orange' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-lg sm:rounded-xl shadow p-2 xs:p-3 sm:p-4 lg:p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm xs:text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-900 truncate">
                    {stat.count}
                  </div>
                  <div className="text-[10px] xs:text-xs sm:text-sm text-gray-600 truncate">{stat.label}</div>
                </div>
                <div className={`p-1 xs:p-2 sm:p-3 bg-${stat.color}-50 rounded-lg`}>
                  <stat.icon className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-blue-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Features Section */}
      <div className="grid grid-cols-2 xs:grid-cols-4 gap-1.5 xs:gap-2 sm:gap-3 lg:gap-4">
        {[
          { icon: Truck, title: "Free Shipping", desc: "Over Rp 500K", color: "bg-blue-50 text-blue-600" },
          { icon: Shield, title: "Secure Payment", desc: "100% Secure", color: "bg-green-50 text-green-600" },
          { icon: Clock, title: "24/7 Support", desc: "We're Here", color: "bg-purple-50 text-purple-600" },
          { icon: Package, title: "Easy Returns", desc: "30 Days", color: "bg-orange-50 text-orange-600" }
        ].map((feature, index) => (
          <div key={index} className="bg-white p-2 xs:p-3 sm:p-4 rounded-lg sm:rounded-xl border hover:shadow-md transition-shadow text-center">
            <div className={`inline-flex p-1.5 xs:p-2 sm:p-3 rounded-lg mb-1 xs:mb-2 sm:mb-3 ${feature.color}`}>
              <feature.icon className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="text-[10px] xs:text-xs sm:text-sm font-semibold truncate">{feature.title}</div>
            <div className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600 truncate">{feature.desc}</div>
          </div>
        ))}
      </div>

      {/* Flash Sale Countdown Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 xs:gap-4">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start mb-1 xs:mb-2">
              <Zap className="h-4 w-4 xs:h-5 xs:w-5 sm:h-6 sm:w-6 mr-1 xs:mr-2 animate-pulse" />
              <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold">Flash Sale Ends Soon!</h2>
            </div>
            <p className="text-xs xs:text-sm sm:text-base opacity-90">Hurry! Limited time offers ending in:</p>
          </div>
          <div className="flex items-center space-x-1 xs:space-x-2 sm:space-x-4">
            {['02', '45', '30'].map((time, index) => (
              <div key={index} className="text-center">
                <div className="text-sm xs:text-base sm:text-lg lg:text-xl xl:text-2xl font-bold bg-white/20 px-2 xs:px-3 sm:px-4 py-1 xs:py-2 rounded-lg">
                  {time}
                </div>
                <div className="text-[8px] xs:text-xs mt-0.5 xs:mt-1">
                  {['Hours', 'Minutes', 'Seconds'][index]}
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/flash-sale"
            className="px-3 xs:px-4 sm:px-6 py-1.5 xs:py-2 sm:py-3 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl text-xs xs:text-sm sm:text-base whitespace-nowrap"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Flash Sale Products Section */}
      <section className="space-y-3 xs:space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 xs:space-x-2">
            <div className="bg-gradient-to-r from-orange-100 to-red-100 p-1.5 xs:p-2 rounded-lg">
              <Zap className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Flash Sale</h2>
              <p className="text-xs text-gray-600 hidden xs:block">Limited time offers</p>
            </div>
          </div>
          <Link to="/flash-sale" className="text-orange-600 hover:text-orange-700 font-medium flex items-center text-xs xs:text-sm sm:text-base">
            View All
            <ArrowRight className="ml-0.5 xs:ml-1 sm:ml-2 h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4" />
          </Link>
        </div>
        
        {flashSaleProducts.length > 0 ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 lg:gap-6">
            {flashSaleProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg sm:rounded-xl shadow overflow-hidden border border-orange-100 hover:shadow-lg transition-shadow group">
                <div className="relative pt-[75%] xs:pt-[100%] bg-gray-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-1.5 xs:top-2 sm:top-3 left-1.5 xs:left-2 sm:left-3">
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-1.5 xs:px-2 sm:px-3 py-0.5 xs:py-1 rounded text-xs xs:text-sm font-bold shadow-lg">
                      {product.discount}% OFF
                    </div>
                  </div>
                </div>
                <div className="p-2 xs:p-3 sm:p-4 lg:p-6">
                  <div className="flex items-center text-[10px] xs:text-xs text-gray-500 mb-1 sm:mb-2">
                    <Tag className="h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4 mr-0.5 xs:mr-1 flex-shrink-0" />
                    <span className="capitalize truncate">{product.category}</span>
                  </div>
                  
                  <h3 className="font-semibold text-xs xs:text-sm sm:text-base lg:text-lg mb-1 sm:mb-2 line-clamp-1">{product.name}</h3>
                  
                  <div className="flex items-center mb-1 xs:mb-2 sm:mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-2 w-2 xs:h-3 xs:w-3 sm:h-4 sm:w-4 ${
                            i < Math.floor(product.rating || 0) ? 'fill-current' : ''
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] xs:text-xs text-gray-600 ml-0.5 xs:ml-1 sm:ml-2">
                      ({product.reviews || 0})
                    </span>
                  </div>
                  
                  <div className="mb-2 sm:mb-4 space-y-0.5 xs:space-y-1">
                    <div className="flex items-baseline flex-wrap">
                      <div className="text-xs xs:text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-900 truncate">
                        {formatPrice(product.discountPrice)}
                      </div>
                      <div className="ml-0.5 xs:ml-1 sm:ml-2 text-[10px] xs:text-xs sm:text-sm text-gray-500 line-through truncate">
                        {formatPrice(product.originalPrice)}
                      </div>
                    </div>
                    <div className="text-[10px] xs:text-xs sm:text-sm text-green-600 font-medium truncate">
                      Save {formatPrice(product.originalPrice - product.discountPrice)}
                    </div>
                  </div>
                  
                  <Link
                    to={`/product/${product.id}`}
                    className="block w-full py-1.5 xs:py-2 sm:py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-center rounded-lg hover:from-orange-600 hover:to-red-600 transition-all font-medium text-xs xs:text-sm sm:text-base shadow-md hover:shadow-lg"
                  >
                    View Deal
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
            <Zap className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">No flash sale products</h3>
            <p className="text-xs sm:text-sm text-gray-600">Check back later for amazing deals!</p>
          </div>
        )}
      </section>

      {/* Featured Products dengan lazy loading */}
      <section className="space-y-3 xs:space-y-4 sm:space-y-6">
        <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-1 xs:gap-0">
          <div>
            <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Featured Products</h2>
            <p className="text-xs text-gray-600 mt-0.5 hidden xs:block">Curated selection of top-rated tech</p>
          </div>
          <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium text-xs xs:text-sm sm:text-base flex items-center">
            View All
            <ArrowRight className="ml-0.5 xs:ml-1 sm:ml-2 h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4" />
          </Link>
        </div>
        
        <Suspense fallback={<LoadingFallback />}>
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 lg:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
              <Star className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">No featured products</h3>
              <p className="text-xs sm:text-sm text-gray-600">Check out our products page!</p>
            </div>
          )}
        </Suspense>
      </section>

      {/* New Arrivals */}
      <section className="space-y-3 xs:space-y-4 sm:space-y-6">
        <div className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-1 xs:gap-0">
          <div>
            <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">New Arrivals</h2>
            <p className="text-xs text-gray-600 mt-0.5 hidden xs:block">Latest tech additions</p>
          </div>
          <Link to="/products?sort=newest" className="text-blue-600 hover:text-blue-700 font-medium text-xs xs:text-sm sm:text-base flex items-center">
            View All
            <ArrowRight className="ml-0.5 xs:ml-1 sm:ml-2 h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4" />
          </Link>
        </div>
        
        {newArrivals.length > 0 ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 lg:gap-6">
            {newArrivals.map((product) => (
              <div key={product.id} className="bg-white rounded-lg sm:rounded-xl shadow overflow-hidden border border-blue-100 hover:shadow-lg transition-shadow group">
                <div className="relative pt-[75%] xs:pt-[100%] bg-gray-50 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  {product.isNew && (
                    <div className="absolute top-1.5 xs:top-2 sm:top-3 left-1.5 xs:left-2 sm:left-3">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-1.5 xs:px-2 sm:px-3 py-0.5 xs:py-1 rounded text-xs xs:text-sm font-bold shadow-lg">
                        NEW
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-2 xs:p-3 sm:p-4 lg:p-6">
                  <div className="flex items-center text-[10px] xs:text-xs text-gray-500 mb-1 sm:mb-2">
                    <Tag className="h-2.5 w-2.5 xs:h-3 xs:w-3 sm:h-4 sm:w-4 mr-0.5 xs:mr-1 flex-shrink-0" />
                    <span className="capitalize truncate">{product.category}</span>
                  </div>
                  
                  <h3 className="font-semibold text-xs xs:text-sm sm:text-base lg:text-lg mb-1 sm:mb-2 line-clamp-1">{product.name}</h3>
                  
                  <div className="flex items-center mb-1 xs:mb-2 sm:mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-2 w-2 xs:h-3 xs:w-3 sm:h-4 sm:w-4 ${
                            i < Math.floor(product.rating || 0) ? 'fill-current' : ''
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] xs:text-xs text-gray-600 ml-0.5 xs:ml-1 sm:ml-2">
                      ({product.reviews || 0})
                    </span>
                  </div>
                  
                  <div className="mb-2 sm:mb-4">
                    <div className="text-xs xs:text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-900 truncate">
                      {formatPrice(product.price)}
                    </div>
                  </div>
                  
                  <Link
                    to={`/product/${product.id}`}
                    className="block w-full py-1.5 xs:py-2 sm:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium text-xs xs:text-sm sm:text-base shadow-md hover:shadow-lg"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
            <Package className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">No new arrivals</h3>
            <p className="text-xs sm:text-sm text-gray-600">Check back soon!</p>
          </div>
        )}
      </section>

      {/* Category Section */}
      <section>
        <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 xs:mb-3 sm:mb-4 lg:mb-6">Shop by Category</h2>
        {categories.length > 0 ? (
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 xs:gap-2 sm:gap-3 lg:gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="bg-white p-2 xs:p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl border text-center hover:shadow-md transition-shadow hover:border-blue-200 group"
              >
                <div className={`p-1.5 xs:p-2 sm:p-3 rounded-lg mb-1 xs:mb-2 sm:mb-3 ${category.color} inline-flex group-hover:scale-110 transition-transform`}>
                  <span className="text-base xs:text-lg sm:text-xl md:text-2xl">{category.icon}</span>
                </div>
                <div className="text-[10px] xs:text-xs sm:text-sm font-semibold text-gray-900 truncate">{category.name}</div>
                <div className="text-[8px] xs:text-[10px] sm:text-xs text-gray-600 mt-0.5 truncate">{category.count} products</div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
            <ShoppingCart className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">No categories</h3>
            <p className="text-xs sm:text-sm text-gray-600">Products coming soon!</p>
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 lg:p-8 text-white text-center">
        <h2 className="text-base xs:text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold mb-1 xs:mb-2 sm:mb-3">🎉 Limited Time Offer!</h2>
        <p className="text-xs xs:text-sm sm:text-base lg:text-lg mb-3 xs:mb-4 sm:mb-6 leading-tight">
          Up to 35% off on premium tech. Don't miss out!
        </p>
        <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 justify-center">
          <Link
            to="/flash-sale"
            className="inline-block px-4 xs:px-6 sm:px-8 py-1.5 xs:py-2 sm:py-3 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all text-xs xs:text-sm sm:text-base"
          >
            Shop Flash Sale
          </Link>
          <Link
            to="/products"
            className="inline-block px-4 xs:px-6 sm:px-8 py-1.5 xs:py-2 sm:py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-bold hover:bg-white/30 shadow-lg hover:shadow-xl transition-all text-xs xs:text-sm sm:text-base"
          >
            Browse All Products
          </Link>
        </div>
      </div>

      {/* Mobile CTA Banner */}
      <div className="lg:hidden bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-3 xs:p-4 text-white text-center">
        <div className="flex items-center justify-center mb-1 xs:mb-2">
          <Package className="h-4 w-4 xs:h-5 xs:w-5 mr-1 xs:mr-2" />
          <h3 className="text-sm xs:text-base sm:text-lg font-bold">Download Our App</h3>
        </div>
        <p className="text-xs xs:text-sm mb-2 xs:mb-3">Get better experience on mobile</p>
        <div className="flex justify-center space-x-1.5 xs:space-x-2 sm:space-x-3">
          <button className="px-3 xs:px-4 py-1.5 bg-white text-blue-600 rounded-lg font-semibold text-[10px] xs:text-xs">
            📱 App Store
          </button>
          <button className="px-3 xs:px-4 py-1.5 bg-white text-blue-600 rounded-lg font-semibold text-[10px] xs:text-xs">
            🤖 Play Store
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home