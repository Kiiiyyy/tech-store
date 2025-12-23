// src/components/layout/MainLayout.jsx
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { 
  ShoppingCart, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Search,
  Home,
  Package,
  Zap,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Shield,
  CreditCard,
  Truck
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'

const MainLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [logoutType, setLogoutType] = useState('')
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogoutClick = (type = 'desktop') => {
    setLogoutType(type)
    setShowLogoutConfirm(true)
    if (type === 'mobile') {
      setMobileMenuOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileMenuOpen(false)
    setShowLogoutConfirm(false)
  }

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false)
    if (logoutType === 'mobile') {
      setMobileMenuOpen(true)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-1.5 px-4 text-center">
        <div className="flex items-center justify-center space-x-1 sm:space-x-2">
          <Zap className="h-3 w-3 sm:h-4 sm:w-4 animate-pulse flex-shrink-0" />
          <span className="text-xs sm:text-sm font-medium truncate max-w-[200px] sm:max-w-none">
            🔥 FLASH SALE! Up to 35% OFF
          </span>
          <Link 
            to="/flash-sale" 
            className="ml-1 sm:ml-2 text-xs sm:text-sm underline hover:no-underline whitespace-nowrap flex-shrink-0"
          >
            Shop Now →
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white shadow-sm transition-all duration-300 sticky top-0 z-40 ${
        scrolled ? 'shadow-lg' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Left side - Logo & Mobile Menu Button */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 -ml-1"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center">
                <div className="relative">
                  <ShoppingCart className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-blue-600" />
                  <div className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></div>
                </div>
                <div className="ml-2 sm:ml-3">
                  <span className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 block leading-tight">
                    TechStore
                  </span>
                  <span className="text-[10px] sm:text-xs text-gray-500 block leading-tight">
                    Your Tech Partner
                  </span>
                </div>
              </Link>
            </div>

            {/* Center - Navigation (Desktop) */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              <Link 
                to="/" 
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm lg:text-base"
              >
                <Home className="h-4 w-4 lg:h-5 lg:w-5 mr-1.5" />
                Home
              </Link>
              <Link 
                to="/products" 
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm lg:text-base"
              >
                <Package className="h-4 w-4 lg:h-5 lg:w-5 mr-1.5" />
                Products
              </Link>
              
              {/* Flash Sale Button */}
              <Link 
                to="/flash-sale" 
                className="flex items-center bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 text-orange-600 hover:bg-orange-100 hover:border-orange-300 px-3 py-1.5 rounded-md transition-all group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-orange-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <Zap className="h-3.5 w-3.5 lg:h-4 lg:w-4 mr-1.5 group-hover:scale-110 transition-transform z-10" />
                <span className="font-semibold text-xs lg:text-sm z-10">Flash Sale</span>
              </Link>
              
              {user?.role === 'admin' && (
                <Link 
                  to="/admin/dashboard" 
                  className="flex items-center text-gray-700 hover:text-purple-600 px-3 py-2 rounded-lg hover:bg-purple-50 transition-colors text-sm lg:text-base ml-2"
                >
                  <Shield className="h-4 w-4 lg:h-5 lg:w-5 mr-1.5" />
                  Dashboard
                </Link>
              )}
            </div>

            {/* Right side - Actions */}
            <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4">
              {/* Search (Desktop) */}
              <div className="hidden sm:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-9 pr-3 py-1.5 border border-gray-300 rounded-lg w-40 lg:w-56 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>
              </div>

              {/* Cart */}
              <Link to="/cart" className="relative p-1.5 sm:p-2 group">
                <div className="p-1.5 sm:p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 group-hover:text-blue-600" />
                </div>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 sm:top-0 sm:right-0 bg-red-500 text-white text-[10px] sm:text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center font-medium">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              <div className="flex items-center">
                {user ? (
                  <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
                    {/* Profile Link */}
                    <Link 
                      to="/profile" 
                      className="hidden lg:flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <User className="h-5 w-5" />
                      <span>Profile</span>
                    </Link>
                    
                    <div className="hidden xl:flex items-center space-x-3 border-l pl-4">
                      <div className="flex items-center space-x-2">
                        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium truncate max-w-[100px]">{user.username}</p>
                          <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleLogoutClick('desktop')}
                        className="flex items-center space-x-1 text-gray-700 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-5 w-5" />
                        <span className="hidden lg:inline">Logout</span>
                      </button>
                    </div>

                    {/* Mobile User Info */}
                    <div className="xl:hidden flex items-center">
                      <Link 
                        to="/profile" 
                        className="p-2 rounded-lg hover:bg-blue-50"
                      >
                        <User className="h-5 w-5 text-gray-700" />
                      </Link>
                      <button
                        onClick={() => handleLogoutClick('desktop')}
                        className="p-2 rounded-lg hover:bg-red-50"
                      >
                        <LogOut className="h-5 w-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
                    <Link 
                      to="/login" 
                      className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50"
                    >
                      <User className="h-5 w-5" />
                      <span className="hidden lg:inline">Login</span>
                    </Link>
                    <Link 
                      to="/register" 
                      className="text-blue-600 hover:text-blue-800 font-medium hidden lg:block"
                    >
                      Register
                    </Link>
                    <Link 
                      to="/register" 
                      className="lg:hidden text-blue-600 hover:text-blue-800 p-2"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile search button */}
              <button className="md:hidden p-1.5 rounded-lg hover:bg-gray-100">
                <Search className="h-5 w-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white animate-slideDown">
            <div className="px-3 pt-2 pb-3 space-y-1">
              {/* Mobile Search */}
              <div className="px-2 py-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-base"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-1">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:bg-blue-100"
                >
                  <div className="flex items-center">
                    <Home className="h-5 w-5 mr-3" />
                    <span className="font-medium">Home</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </Link>
                
                <Link 
                  to="/products" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:bg-blue-100"
                >
                  <div className="flex items-center">
                    <Package className="h-5 w-5 mr-3" />
                    <span className="font-medium">Products</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </Link>
                
                {/* Flash Sale Mobile Button */}
                <Link 
                  to="/flash-sale" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors active:bg-orange-200"
                >
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 mr-3" />
                    <span className="font-semibold">Flash Sale</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">HOT</span>
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </Link>
                
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin/dashboard" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors active:bg-purple-100"
                  >
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 mr-3" />
                      <span className="font-medium">Admin Dashboard</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </Link>
                )}
              </div>

              {/* User Links */}
              <div className="border-t border-gray-200 pt-4 mt-3">
                <div className="px-2 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    {user ? (
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{user.username}</p>
                          <p className="text-sm text-gray-500 capitalize">Role: {user.role}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-2">
                        <p className="text-gray-600">Welcome to TechStore!</p>
                        <p className="text-sm text-gray-500 mt-1">Login for better experience</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  {user ? (
                    <>
                      <Link 
                        to="/profile" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:bg-blue-100"
                      >
                        <div className="flex items-center">
                          <User className="h-5 w-5 mr-3" />
                          <span className="font-medium">My Profile</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </Link>
                      
                      <button
                        onClick={() => handleLogoutClick('mobile')}
                        className="flex items-center justify-between w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors active:bg-red-100"
                      >
                        <div className="flex items-center">
                          <LogOut className="h-5 w-5 mr-3" />
                          <span className="font-medium">Logout</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-red-400" />
                      </button>
                    </>
                  ) : (
                    <>
                      <Link 
                        to="/login" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:bg-blue-100"
                      >
                        <div className="flex items-center">
                          <User className="h-5 w-5 mr-3" />
                          <span className="font-medium">Login</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </Link>
                      <Link 
                        to="/register" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors active:bg-blue-800"
                      >
                        <div className="flex items-center">
                          <span className="font-medium">Create Account</span>
                        </div>
                        <ChevronRight className="h-5 w-5" />
                      </Link>
                      <Link 
                        to="/admin/login" 
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors active:bg-purple-100 mt-2"
                      >
                        <div className="flex items-center">
                          <Shield className="h-5 w-5 mr-3" />
                          <span className="font-medium">Admin Login</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        <Outlet />
      </main>

      {/* Top Features Banner */}
      <div className="bg-white border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 py-3 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3">
              <Truck className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-semibold">Free Shipping</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Orders over Rp 500K</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3">
              <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-semibold">Secure Payment</p>
                <p className="text-[10px] sm:text-xs text-gray-500">100% Secure</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3">
              <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-semibold">Easy Returns</p>
                <p className="text-[10px] sm:text-xs text-gray-500">30 Days Return</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3">
              <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-semibold">24/7 Support</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Dedicated Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
            {/* Logo & Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4 sm:mb-6">
                <ShoppingCart className="h-7 w-7 sm:h-8 sm:w-8 text-blue-400 mr-3" />
                <span className="text-xl sm:text-2xl font-bold">TechStore</span>
              </div>
              <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
                Your trusted tech partner since 2024. Quality products at best prices with excellent customer service.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg sm:text-xl">📘</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg sm:text-xl">🐦</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg sm:text-xl">📷</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg sm:text-xl">💼</a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h3>
              <ul className="space-y-2 sm:space-y-3">
                {['Home', 'Products', 'Flash Sale', 'Cart'].map((item) => (
                  <li key={item}>
                    <Link 
                      to={item === 'Flash Sale' ? '/flash-sale' : `/${item.toLowerCase()}`}
                      className={`flex items-center text-gray-400 hover:text-white transition-colors text-sm sm:text-base ${
                        item === 'Flash Sale' ? 'text-orange-300 hover:text-orange-200' : ''
                      }`}
                    >
                      <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Customer Service</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link 
                    to="/login" 
                    className="flex items-center text-gray-400 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                    Customer Login
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/admin/login" 
                    className="flex items-center text-gray-400 hover:text-white transition-colors text-sm sm:text-base"
                  >
                    <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                    Admin Login
                  </Link>
                </li>
                <li className="flex items-center text-gray-400 text-sm sm:text-base">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                  1500-123
                </li>
                <li className="flex items-center text-gray-400 text-sm sm:text-base">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                  support@techstore.com
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Us</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-start text-gray-400 text-sm sm:text-base">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Jl. Teknologi No. 123, Jakarta, Indonesia</span>
                </li>
                <li className="text-gray-400 text-sm sm:text-base">
                  <span className="font-medium block">Business Hours:</span>
                  <span>Mon-Fri: 9AM-6PM</span>
                  <span className="block">Sat: 10AM-4PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
                © 2024 TechStore. All rights reserved. | Privacy Policy | Terms of Service
              </p>
              
              {/* Flash Sale Banner in Footer */}
              <Link 
                to="/flash-sale" 
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 border border-orange-700 px-3 py-1.5 rounded-md transition-colors group"
              >
                <Zap className="h-3.5 w-3.5 text-orange-300 group-hover:scale-110 transition-transform" />
                <span className="text-orange-300 text-xs font-medium">
                  Flash Sale Active
                </span>
              </Link>
            </div>
            
            {/* Payment Methods */}
            <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-800">
              <p className="text-gray-400 text-xs sm:text-sm mb-2 text-center">We Accept:</p>
              <div className="flex justify-center space-x-3">
                {['💳', '🏦', '📱', '💵'].map((icon, index) => (
                  <div key={index} className="text-xl sm:text-2xl bg-gray-800 rounded-lg p-2">
                    {icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-blue-600 text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 z-30 ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 rotate-270" />
      </button>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-sm w-full p-4 sm:p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <LogOut className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Confirm Logout</h3>
                <p className="text-sm text-gray-600">
                  Are you sure you want to logout?
                </p>
              </div>
            </div>
            
            {user && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{user.username}</p>
                    <p className="text-sm text-gray-500 capitalize">Role: {user.role}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={handleCancelLogout}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <LogOut className="h-4 w-4" />
                <span>Yes, Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="flex justify-around items-center py-2">
          <Link 
            to="/" 
            className="flex flex-col items-center p-2 text-gray-700 hover:text-blue-600"
          >
            <Home className="h-5 w-5 mb-1" />
            <span className="text-xs">Home</span>
          </Link>
          
          <Link 
            to="/products" 
            className="flex flex-col items-center p-2 text-gray-700 hover:text-blue-600"
          >
            <Package className="h-5 w-5 mb-1" />
            <span className="text-xs">Products</span>
          </Link>
          
          <Link 
            to="/flash-sale" 
            className="flex flex-col items-center p-2 text-orange-600"
          >
            <div className="relative">
              <Zap className="h-5 w-5 mb-1" />
              <div className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></div>
            </div>
            <span className="text-xs font-medium">Sale</span>
          </Link>
          
          <Link 
            to="/cart" 
            className="flex flex-col items-center p-2 text-gray-700 hover:text-blue-600 relative"
          >
            <ShoppingCart className="h-5 w-5 mb-1" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-2 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <span className="text-xs">Cart</span>
          </Link>
          
          <Link 
            to={user ? "/profile" : "/login"}
            className="flex flex-col items-center p-2 text-gray-700 hover:text-blue-600"
          >
            <User className="h-5 w-5 mb-1" />
            <span className="text-xs">{user ? "Profile" : "Login"}</span>
          </Link>
        </div>
      </div>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        .rotate-270 {
          transform: rotate(-90deg);
        }
      `}</style>
    </div>
  )
}

export default MainLayout