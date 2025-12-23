// src/components/layout/AdminLayout.jsx
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ShoppingBag,
  Home,
  Users,
  Bell,
  ChevronRight,
  Search,
  Shield,
  AlertCircle,
  Calendar,
  DollarSign,
  TrendingUp,
  FileText
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [logoutType, setLogoutType] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-close mobile sidebar on route change
  useEffect(() => {
    setMobileSidebarOpen(false)
  }, [location.pathname])

  const handleLogoutClick = (type = 'desktop') => {
    setLogoutType(type)
    setShowLogoutConfirm(true)
    if (type === 'mobile') {
      setMobileSidebarOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
    setMobileSidebarOpen(false)
    setShowLogoutConfirm(false)
  }

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false)
    if (logoutType === 'mobile') {
      setMobileSidebarOpen(true)
    }
  }

  const navItems = [
    { 
      path: '/admin/dashboard', 
      icon: LayoutDashboard, 
      label: 'Dashboard',
      description: 'Overview & analytics'
    },
    { 
      path: '/admin/products', 
      icon: Package, 
      label: 'Products',
      description: 'Manage inventory'
    },
    { 
      path: '/admin/reports', 
      icon: BarChart3, 
      label: 'Reports',
      description: 'Sales & analytics'
    },
    { 
      path: '/admin/settings', 
      icon: Settings, 
      label: 'Settings',
      description: 'System configuration'
    },
  ]

  const quickStats = [
    { label: 'Total Sales', value: 'Rp 42.5M', icon: DollarSign, change: '+12.5%', color: 'text-green-600', bgColor: 'bg-green-50' },
    { label: 'Orders', value: '1,284', icon: ShoppingBag, change: '+8.2%', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Customers', value: '542', icon: Users, change: '+5.7%', color: 'text-purple-600', bgColor: 'bg-purple-50' },
    { label: 'Growth', value: '24.3%', icon: TrendingUp, change: '+3.1%', color: 'text-orange-600', bgColor: 'bg-orange-50' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm sticky top-0 z-40">
        <div className="px-3 sm:px-4 py-3 flex justify-between items-center">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileSidebarOpen ? (
              <X className="h-5 w-5 text-gray-700" />
            ) : (
              <Menu className="h-5 w-5 text-gray-700" />
            )}
          </button>
          
          <Link to="/admin/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900 leading-tight">TechStore</h1>
              <p className="text-[10px] text-gray-500 leading-tight">Admin Panel</p>
            </div>
          </Link>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
            </button>
            <Link to="/" className="p-2 rounded-lg hover:bg-gray-100">
              <Home className="h-5 w-5 text-gray-600" />
            </Link>
          </div>
        </div>

        {/* Quick Stats Bar - Mobile */}
        <div className="px-3 sm:px-4 pb-3">
          <div className="grid grid-cols-2 gap-2">
            {quickStats.slice(0, 2).map((stat, index) => (
              <div key={index} className={`${stat.bgColor} rounded-lg p-3`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                    <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/50">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-1 text-xs text-gray-500">{stat.change}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <div className={`hidden lg:flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'w-72' : 'w-20'
        }`}>
          <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
            {/* Logo Section */}
            <div className={`flex items-center ${
              sidebarOpen ? 'justify-between px-6' : 'justify-center'
            } h-16 border-b border-gray-200`}>
              {sidebarOpen ? (
                <>
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-gray-900">TechStore</h1>
                      <p className="text-xs text-gray-500">Admin Panel</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <ChevronRight className="h-5 w-5 text-gray-500" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-3"
                  >
                    <div className="h-9 w-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                  </button>
                </>
              )}
            </div>

            {/* Search Bar - Desktop */}
            <div className={`p-4 border-b border-gray-200 ${
              sidebarOpen ? 'block' : 'hidden'
            }`}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search admin..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
              <div className="px-3 space-y-1">
                <div className={`px-3 mb-4 ${sidebarOpen ? 'block' : 'hidden'}`}>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Main Menu</p>
                </div>
                
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center rounded-lg mx-2 transition-all ${
                      isActive(item.path)
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    } ${
                      sidebarOpen ? 'px-4 py-3 space-x-3' : 'px-3 py-3 justify-center'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      isActive(item.path) 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    {sidebarOpen && (
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{item.label}</p>
                        <p className="text-xs text-gray-500 truncate">{item.description}</p>
                      </div>
                    )}
                    {sidebarOpen && isActive(item.path) && (
                      <ChevronRight className="h-4 w-4 text-blue-500" />
                    )}
                  </Link>
                ))}
              </div>

              {/* Quick Stats - Desktop Collapsed */}
              {!sidebarOpen && (
                <div className="mt-6 px-2">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-3">
                    <div className="text-center">
                      <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="h-4 w-4 text-white" />
                      </div>
                      <p className="text-xs text-gray-600">Sales</p>
                      <p className="text-sm font-bold text-gray-900">+12.5%</p>
                    </div>
                  </div>
                </div>
              )}
            </nav>

            {/* User Profile & Logout */}
            <div className={`border-t border-gray-200 p-4 ${
              sidebarOpen ? 'block' : 'hidden'
            }`}>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {user?.username?.charAt(0).toUpperCase() || 'A'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{user?.username || 'Admin'}</p>
                  <p className="text-xs text-gray-500 truncate">Administrator</p>
                </div>
              </div>
              
              <button
                onClick={() => handleLogoutClick('desktop')}
                className="mt-4 flex items-center justify-center space-x-2 w-full px-4 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:from-red-600 hover:to-orange-600 transition-all"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-medium">Logout</span>
              </button>
            </div>

            {/* Collapsed Logout Button */}
            {!sidebarOpen && (
              <div className="border-t border-gray-200 p-3">
                <button
                  onClick={() => handleLogoutClick('desktop')}
                  className="flex items-center justify-center w-full p-3 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Mobile */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setMobileSidebarOpen(false)}
            />
            
            {/* Sidebar Content */}
            <div className="relative flex flex-col w-full max-w-xs bg-white h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-gray-900">TechStore Admin</h1>
                    <p className="text-xs text-gray-500">Control Panel</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* User Info */}
              <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-base">
                      {user?.username?.charAt(0).toUpperCase() || 'A'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 truncate">{user?.username || 'Administrator'}</p>
                    <p className="text-sm text-gray-600 truncate">Role: Administrator</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Active</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Online</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats - Mobile */}
              <div className="p-4">
                <div className="grid grid-cols-2 gap-3">
                  {quickStats.map((stat, index) => (
                    <div key={index} className={`${stat.bgColor} rounded-xl p-3`}>
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        <span className="text-xs font-medium text-gray-600">{stat.change}</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex-1 overflow-y-auto px-3">
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                        isActive(item.path)
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          isActive(item.path) 
                            ? 'bg-white/20' 
                            : 'bg-gray-100'
                        }`}>
                          <item.icon className={`h-5 w-5 ${
                            isActive(item.path) ? 'text-white' : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className={`text-xs ${
                            isActive(item.path) ? 'text-white/80' : 'text-gray-500'
                          }`}>{item.description}</p>
                        </div>
                      </div>
                      {isActive(item.path) && (
                        <ChevronRight className="h-5 w-5 text-white" />
                      )}
                    </Link>
                  ))}
                </div>


              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Last login: Today</span>
                    </div>
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  </div>
                  
                  <button
                    onClick={() => handleLogoutClick('mobile')}
                    className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:from-red-600 hover:to-orange-600 transition-all shadow-md"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-bold">Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Top Bar - Desktop */}
          <div className={`hidden lg:flex items-center justify-between bg-white border-b border-gray-200 sticky top-0 z-30 transition-all duration-300 ${
            scrolled ? 'shadow-sm py-2' : 'py-4'
          } px-6`}>
            <div className="flex-1">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <Menu className="h-5 w-5 text-gray-600" />
                </button>
                
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search dashboard, reports, products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Alerts */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100">
                <AlertCircle className="h-5 w-5 text-gray-600" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-yellow-500 rounded-full"></span>
              </button>

              {/* Store Link */}
              <Link
                to="/"
                className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="text-sm font-medium">View Store</span>
              </Link>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="text-right hidden xl:block">
                  <p className="text-sm font-medium text-gray-900">{user?.username || 'Administrator'}</p>
                  <p className="text-xs text-gray-500">Admin Account</p>
                </div>
                <div className="h-9 w-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {user?.username?.charAt(0).toUpperCase() || 'A'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats - Desktop */}
          <div className="hidden lg:block bg-gradient-to-r from-blue-50/50 to-purple-50/50 border-b border-gray-200">
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickStats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{stat.label}</p>
                        <p className={`text-xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
                        <p className="text-xs text-gray-500 mt-1">{stat.change} from last month</p>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <main className={`${scrolled ? 'pt-4' : 'pt-6'} pb-6 px-3 sm:px-4 lg:px-6`}>
            <div className="max-w-7xl mx-auto">
              {/* Breadcrumb - Mobile */}
              <div className="lg:hidden mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Link to="/admin/dashboard" className="hover:text-blue-600">
                    Admin
                  </Link>
                  <ChevronRight className="h-4 w-4" />
                  <span className="font-medium text-gray-900 capitalize">
                    {location.pathname.split('/').pop() || 'Dashboard'}
                  </span>
                </div>
              </div>

              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-sm sm:max-w-md w-full p-4 sm:p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-red-100 to-orange-100 rounded-lg">
                <LogOut className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Confirm Logout</h3>
                <p className="text-sm text-gray-600">
                  Are you sure you want to logout from admin panel?
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{user?.username || 'Administrator'}</p>
                  <p className="text-sm text-gray-600">Administrator Account</p>
                  <p className="text-xs text-gray-500 mt-1">You will be redirected to login page</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={handleCancelLogout}
                className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:from-red-600 hover:to-orange-600 transition-all flex items-center justify-center space-x-2 text-sm sm:text-base shadow-md"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-medium">Yes, Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

    

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  )
}

export default AdminLayout