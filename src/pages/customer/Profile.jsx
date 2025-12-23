// src/pages/customer/Profile.jsx
import { useState, useEffect, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ShoppingBag, 
  Heart, 
  Settings,
  Edit,
  Save,
  X,
  Lock,
  Eye,
  EyeOff,
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  FileText,
  Truck,
  CreditCard,
  Home,
  Calendar,
  Printer
} from 'lucide-react'
import toast from 'react-hot-toast'

// Lazy load components for better performance
const LazyOrderModal = lazy(() => Promise.resolve({
  default: ({ 
    selectedOrder, 
    showOrderModal, 
    setShowOrderModal, 
    handlePrintOrder,
    getOrderStatusIcon,
    getOrderStatusColor,
    formatCurrency,
    formatDate 
  }) => (
    showOrderModal && selectedOrder && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold">Order Details</h2>
              <p className="text-sm text-gray-600">Order ID: {selectedOrder.id}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrintOrder}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Printer className="h-4 w-4" />
                <span>Print</span>
              </button>
              <button
                onClick={() => setShowOrderModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Order Status & Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getOrderStatusIcon(selectedOrder.status)}
                  <div>
                    <p className="text-sm text-gray-600">Order Status</p>
                    <p className={`font-medium ${getOrderStatusColor(selectedOrder.status).split(' ')[1]}`}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Order Date</p>
                    <p className="font-medium">
                      {formatDate(selectedOrder.date || selectedOrder.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium">
                      {selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="border rounded-lg">
              <div className="bg-gray-50 px-6 py-4 border-b">
                <h3 className="font-semibold">Order Items</h3>
              </div>
              <div className="divide-y">
                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  selectedOrder.items.map((item, index) => (
                    <div key={index} className="px-6 py-4 flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <div className="h-16 w-16 bg-gray-100 rounded flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="h-12 w-12 object-contain" loading="lazy" />
                          ) : (
                            <Package className="h-8 w-8 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            Quantity: {item.quantity} × {formatCurrency(item.price)}
                          </p>
                        </div>
                      </div>
                      <div className="font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center text-gray-500">
                    No items found in this order
                  </div>
                )}
              </div>
            </div>

            {/* Customer Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border rounded-lg">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h3 className="font-semibold">Customer Information</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Customer Name</p>
                    <p className="font-medium">{selectedOrder.customer || selectedOrder.username}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{selectedOrder.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{selectedOrder.phone}</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <div className="flex items-center space-x-2">
                    <Home className="h-5 w-5" />
                    <h3 className="font-semibold">Shipping Address</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-medium">{selectedOrder.customer || selectedOrder.username}</p>
                  <p className="text-gray-700 mt-2">{selectedOrder.address}</p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border rounded-lg">
              <div className="bg-gray-50 px-6 py-4 border-b">
                <h3 className="font-semibold">Order Summary</h3>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(selectedOrder.subtotal || selectedOrder.amount * 0.89)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (11%)</span>
                    <span>{formatCurrency(selectedOrder.amount * 0.11)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {selectedOrder.shipping === 0 ? (
                        <span className="text-green-600 font-medium">FREE</span>
                      ) : (
                        formatCurrency(selectedOrder.shipping || 0)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-3">
                    <span>Total Amount</span>
                    <span className="text-blue-600">{formatCurrency(selectedOrder.amount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="sticky bottom-0 bg-white border-t p-6">
            <div className="flex justify-between">
              <button
                onClick={() => setShowOrderModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              {selectedOrder.status === 'pending' && (
                <button
                  onClick={() => {
                    toast.error('Cancel order feature coming soon!');
                    setShowOrderModal(false);
                  }}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  )
}))

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading profile...</p>
    </div>
  </div>
)

const Profile = () => {
  const navigate = useNavigate()
  const { user, updateProfile, changePassword, getUserOrders } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [editMode, setEditMode] = useState(false)
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orders, setOrders] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showOrderModal, setShowOrderModal] = useState(false)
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
    if (!user) {
      navigate('/login', { state: { from: '/profile' } })
      return
    }

    // Initialize profile data
    setProfileData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || ''
    })

    // Load user orders
    const userOrders = getUserOrders()
    // Add default status if not exists
    const formattedOrders = userOrders.map(order => ({
      ...order,
      status: order.status || 'pending'
    }))
    setOrders(formattedOrders)
    setIsLoading(false)
  }, [user, navigate, getUserOrders])

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = updateProfile(profileData)
      if (result.success) {
        toast.success('Profile updated successfully!')
        setEditMode(false)
      } else {
        toast.error(result.message || 'Failed to update profile')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = changePassword(
        passwordData.currentPassword,
        passwordData.newPassword,
        passwordData.confirmPassword
      )

      if (result.success) {
        toast.success('Password changed successfully!')
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
      } else {
        toast.error(result.message || 'Failed to change password')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getOrderStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'shipped': return 'bg-purple-100 text-purple-800'
      case 'canceled': return 'bg-red-100 text-red-800'
      case 'delivered': return 'bg-emerald-100 text-emerald-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getOrderStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return <CheckCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      case 'processing': return <Package className="h-4 w-4" />
      case 'shipped': return <Truck className="h-4 w-4" />
      case 'delivered': return <CheckCircle className="h-4 w-4" />
      case 'canceled': return <AlertCircle className="h-4 w-4" />
      default: return <Package className="h-4 w-4" />
    }
  }

  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order)
    setShowOrderModal(true)
  }

  const handlePrintOrder = () => {
    window.print()
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: amount >= 1000000 ? 'compact' : 'standard',
      minimumFractionDigits: 0,
      maximumFractionDigits: amount >= 1000000 ? 1 : 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    const options = isMobile ? {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    } : {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleDateString('id-ID', options)
  }

  if (isLoading) {
    return <LoadingFallback />
  }

  if (!user) {
    return <LoadingFallback />
  }

  return (
    <div className="space-y-4 xs:space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 xs:gap-4">
        <div>
          <h1 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900">My Account</h1>
          <p className="text-gray-600 text-sm xs:text-base">
            Welcome back, {user.fullName || user.username}!
          </p>
        </div>
        
        <div className="flex items-center text-xs xs:text-sm text-gray-600">
          <div className="flex items-center">
            <User className="h-3 w-3 xs:h-4 xs:w-4 mr-1" />
            <span>Member since {new Date(user.createdAt).toLocaleDateString('id-ID')}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 xs:gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg xs:rounded-xl shadow p-4 xs:p-5 sm:p-6">
            <div className="flex flex-col items-center mb-4 xs:mb-6">
              <div className="h-16 w-16 xs:h-20 xs:w-20 sm:h-24 sm:w-24 bg-blue-100 rounded-full flex items-center justify-center mb-2 xs:mb-3 sm:mb-4">
                <User className="h-8 w-8 xs:h-10 xs:w-10 sm:h-12 sm:w-12 text-blue-600" />
              </div>
              <h3 className="font-bold text-base xs:text-lg text-center truncate w-full">{user.fullName || user.username}</h3>
              <p className="text-xs xs:text-sm text-gray-600 truncate w-full text-center">{user.email}</p>
              <span className="mt-1 xs:mt-2 px-2 xs:px-3 py-0.5 xs:py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                {user.role === 'admin' ? 'Administrator' : 'Premium Member'}
              </span>
            </div>

            <nav className="space-y-1 xs:space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center space-x-2 xs:space-x-3 w-full px-3 xs:px-4 py-2 xs:py-3 text-left rounded-lg transition-colors text-sm xs:text-base ${
                  activeTab === 'profile'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <User className="h-4 w-4 xs:h-5 xs:w-5" />
                <span className="truncate">Profile Information</span>
              </button>
              
              <button
                onClick={() => setActiveTab('orders')}
                className={`flex items-center space-x-2 xs:space-x-3 w-full px-3 xs:px-4 py-2 xs:py-3 text-left rounded-lg transition-colors text-sm xs:text-base ${
                  activeTab === 'orders'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <ShoppingBag className="h-4 w-4 xs:h-5 xs:w-5" />
                <span className="truncate">My Orders ({orders.length})</span>
              </button>
              
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`flex items-center space-x-2 xs:space-x-3 w-full px-3 xs:px-4 py-2 xs:py-3 text-left rounded-lg transition-colors text-sm xs:text-base ${
                  activeTab === 'wishlist'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Heart className="h-4 w-4 xs:h-5 xs:w-5" />
                <span className="truncate">Wishlist ({user.wishlist?.length || 0})</span>
              </button>
              
              <button
                onClick={() => setActiveTab('security')}
                className={`flex items-center space-x-2 xs:space-x-3 w-full px-3 xs:px-4 py-2 xs:py-3 text-left rounded-lg transition-colors text-sm xs:text-base ${
                  activeTab === 'security'
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Lock className="h-4 w-4 xs:h-5 xs:w-5" />
                <span className="truncate">Security</span>
              </button>
              
              {user.role === 'admin' && (
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="flex items-center space-x-2 xs:space-x-3 w-full px-3 xs:px-4 py-2 xs:py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors text-sm xs:text-base"
                >
                  <Settings className="h-4 w-4 xs:h-5 xs:w-5" />
                  <span className="truncate">Admin Dashboard</span>
                </button>
              )}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-lg xs:rounded-xl shadow">
              <div className="p-4 xs:p-5 sm:p-6 border-b flex flex-col xs:flex-row xs:items-center justify-between gap-2 xs:gap-0">
                <h2 className="text-base xs:text-lg font-semibold">Profile Information</h2>
                {!editMode ? (
                  <button
                    onClick={() => setEditMode(true)}
                    className="flex items-center space-x-1 xs:space-x-2 text-blue-600 hover:text-blue-800 text-sm xs:text-base self-start xs:self-auto"
                  >
                    <Edit className="h-3 w-3 xs:h-4 xs:w-4" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setEditMode(false)}
                    className="flex items-center space-x-1 xs:space-x-2 text-gray-600 hover:text-gray-800 text-sm xs:text-base self-start xs:self-auto"
                  >
                    <X className="h-3 w-3 xs:h-4 xs:w-4" />
                    <span>Cancel</span>
                  </button>
                )}
              </div>
              
              <div className="p-4 xs:p-5 sm:p-6">
                <form onSubmit={handleProfileUpdate}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-6">
                    <div>
                      <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                        <div className="flex items-center">
                          <User className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-2 text-gray-400" />
                          Full Name
                        </div>
                      </label>
                      <input
                        type="text"
                        value={profileData.fullName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
                        disabled={!editMode}
                        className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                          editMode ? 'border-gray-300' : 'border-transparent bg-gray-50'
                        }`}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                        <div className="flex items-center">
                          <Mail className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-2 text-gray-400" />
                          Email Address
                        </div>
                      </label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        disabled={!editMode}
                        className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                          editMode ? 'border-gray-300' : 'border-transparent bg-gray-50'
                        }`}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                        <div className="flex items-center">
                          <Phone className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-2 text-gray-400" />
                          Phone Number
                        </div>
                      </label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        disabled={!editMode}
                        className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                          editMode ? 'border-gray-300' : 'border-transparent bg-gray-50'
                        }`}
                      />
                    </div>
                    
                    <div className="md:col-span-1 lg:col-span-2">
                      <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                        <div className="flex items-center">
                          <MapPin className="h-3 w-3 xs:h-4 xs:w-4 mr-1 xs:mr-2 text-gray-400" />
                          Address
                        </div>
                      </label>
                      <textarea
                        value={profileData.address}
                        onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                        disabled={!editMode}
                        rows={3}
                        className={`w-full px-3 xs:px-4 py-1.5 xs:py-2 border rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base ${
                          editMode ? 'border-gray-300' : 'border-transparent bg-gray-50'
                        }`}
                      />
                    </div>
                  </div>
                  
                  {editMode && (
                    <div className="mt-4 xs:mt-6 pt-4 xs:pt-6 border-t">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center space-x-1 xs:space-x-2 px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm xs:text-base"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-3 w-3 xs:h-4 xs:w-4 border-b-2 border-white"></div>
                            <span>Saving...</span>
                          </>
                        ) : (
                          <>
                            <Save className="h-3 w-3 xs:h-4 xs:w-4" />
                            <span>Save Changes</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}
          
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-lg xs:rounded-xl shadow">
              <div className="p-4 xs:p-5 sm:p-6 border-b">
                <h2 className="text-base xs:text-lg font-semibold">My Orders</h2>
                <p className="text-xs xs:text-sm text-gray-600 mt-1">
                  {orders.length} total orders
                </p>
              </div>
              
              <div className="overflow-x-auto">
                {orders.length === 0 ? (
                  <div className="p-6 xs:p-8 sm:p-12 text-center">
                    <ShoppingBag className="h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 text-gray-400 mx-auto mb-3 xs:mb-4" />
                    <h3 className="text-base xs:text-lg font-medium text-gray-900 mb-1 xs:mb-2">No orders yet</h3>
                    <p className="text-gray-600 mb-4 xs:mb-6 text-sm xs:text-base">
                      You haven't placed any orders. Start shopping now!
                    </p>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm xs:text-base"
                    >
                      Browse Products
                    </button>
                  </div>
                ) : (
                  <div className={isMobile ? "divide-y divide-gray-200" : ""}>
                    {isMobile ? (
                      // Mobile view: Cards
                      <div className="p-3 xs:p-4">
                        {orders.map((order) => (
                          <div key={order.id} className="bg-gray-50 rounded-lg p-3 xs:p-4 mb-3 xs:mb-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-medium text-sm xs:text-base">Order #{order.id}</p>
                                <p className="text-xs xs:text-sm text-gray-600">
                                  {new Date(order.date || order.createdAt).toLocaleDateString('id-ID', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                  })}
                                </p>
                              </div>
                              <div className="flex items-center">
                                {getOrderStatusIcon(order.status)}
                                <span className={`ml-1.5 px-1.5 xs:px-2 py-0.5 text-xs font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
                                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                              </div>
                            </div>
                            <div className="flex justify-between items-center mt-3">
                              <div>
                                <p className="text-sm font-medium">{formatCurrency(order.amount)}</p>
                              </div>
                              <button
                                onClick={() => handleViewOrderDetails(order)}
                                className="flex items-center text-xs xs:text-sm text-blue-600 hover:text-blue-800"
                              >
                                <FileText className="h-3 w-3 xs:h-4 xs:w-4 mr-1" />
                                Details
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Desktop view: Table
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Order ID
                            </th>
                            <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50">
                              <td className="px-4 xs:px-6 py-3 xs:py-4 whitespace-nowrap">
                                <div className="text-xs xs:text-sm font-medium text-gray-900 truncate">
                                  {order.id}
                                </div>
                              </td>
                              <td className="px-4 xs:px-6 py-3 xs:py-4 whitespace-nowrap">
                                <div className="text-xs xs:text-sm text-gray-600">
                                  {new Date(order.date || order.createdAt).toLocaleDateString('id-ID', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                  })}
                                </div>
                              </td>
                              <td className="px-4 xs:px-6 py-3 xs:py-4 whitespace-nowrap">
                                <div className="text-xs xs:text-sm font-medium text-gray-900">
                                  {formatCurrency(order.amount)}
                                </div>
                              </td>
                              <td className="px-4 xs:px-6 py-3 xs:py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  {getOrderStatusIcon(order.status)}
                                  <span className={`ml-1.5 px-1.5 xs:px-2 py-0.5 text-xs font-medium rounded-full ${getOrderStatusColor(order.status)}`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 xs:px-6 py-3 xs:py-4 whitespace-nowrap">
                                <button
                                  onClick={() => handleViewOrderDetails(order)}
                                  className="flex items-center text-xs xs:text-sm text-blue-600 hover:text-blue-800"
                                >
                                  <FileText className="h-3 w-3 xs:h-4 xs:w-4 mr-1" />
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div className="bg-white rounded-lg xs:rounded-xl shadow">
              <div className="p-4 xs:p-5 sm:p-6 border-b">
                <h2 className="text-base xs:text-lg font-semibold">My Wishlist</h2>
                <p className="text-xs xs:text-sm text-gray-600 mt-1">
                  {user.wishlist?.length || 0} saved items
                </p>
              </div>
              
              <div className="p-6 xs:p-8 text-center">
                {!user.wishlist || user.wishlist.length === 0 ? (
                  <>
                    <Heart className="h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 text-gray-400 mx-auto mb-3 xs:mb-4" />
                    <h3 className="text-base xs:text-lg font-medium text-gray-900 mb-1 xs:mb-2">Your wishlist is empty</h3>
                    <p className="text-gray-600 mb-4 xs:mb-6 text-sm xs:text-base">
                      Save items you love for later
                    </p>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm xs:text-base"
                    >
                      Start Shopping
                    </button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Wishlist feature coming soon!</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="bg-white rounded-lg xs:rounded-xl shadow">
              <div className="p-4 xs:p-5 sm:p-6 border-b">
                <h2 className="text-base xs:text-lg font-semibold">Security Settings</h2>
                <p className="text-xs xs:text-sm text-gray-600 mt-1">
                  Change your password and secure your account
                </p>
              </div>
              
              <div className="p-4 xs:p-5 sm:p-6">
                <form onSubmit={handlePasswordChange} className="space-y-4 xs:space-y-6 max-w-lg">
                  <div>
                    <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="w-full px-3 xs:px-4 py-1.5 xs:py-2 border border-gray-300 rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base pr-10"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showCurrentPassword ? <EyeOff className="h-4 w-4 xs:h-5 xs:w-5" /> : <Eye className="h-4 w-4 xs:h-5 xs:w-5" />}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="w-full px-3 xs:px-4 py-1.5 xs:py-2 border border-gray-300 rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base pr-10"
                        placeholder="Enter new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4 xs:h-5 xs:w-5" /> : <Eye className="h-4 w-4 xs:h-5 xs:w-5" />}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-1 xs:mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="w-full px-3 xs:px-4 py-1.5 xs:py-2 border border-gray-300 rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base pr-10"
                        placeholder="Confirm new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4 xs:h-5 xs:w-5" /> : <Eye className="h-4 w-4 xs:h-5 xs:w-5" />}
                      </button>
                    </div>
                  </div>
                  
                  <div className="pt-3 xs:pt-4 border-t">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center space-x-1 xs:space-x-2 px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm xs:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-3 w-3 xs:h-4 xs:w-4 border-b-2 border-white"></div>
                          <span>Updating Password...</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3 xs:h-4 xs:w-4" />
                          <span>Change Password</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
                
                {/* Account Info */}
                <div className="mt-6 xs:mt-8 pt-4 xs:pt-6 border-t">
                  <h3 className="font-medium text-gray-900 mb-2 xs:mb-4 text-sm xs:text-base">Account Information</h3>
                  <div className="bg-gray-50 rounded-lg p-3 xs:p-4">
                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
                      <div>
                        <p className="text-xs xs:text-sm text-gray-600">Account Created</p>
                        <p className="font-medium text-xs xs:text-sm">
                          {new Date(user.createdAt).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: isMobile ? 'short' : 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs xs:text-sm text-gray-600">Account Type</p>
                        <p className="font-medium text-xs xs:text-sm">
                          {user.role === 'admin' ? 'Administrator' : 'Customer'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal (Lazy Loaded) */}
      <Suspense fallback={null}>
        <LazyOrderModal
          selectedOrder={selectedOrder}
          showOrderModal={showOrderModal}
          setShowOrderModal={setShowOrderModal}
          handlePrintOrder={handlePrintOrder}
          getOrderStatusIcon={getOrderStatusIcon}
          getOrderStatusColor={getOrderStatusColor}
          formatCurrency={formatCurrency}
          formatDate={formatDate}
        />
      </Suspense>
    </div>
  )
}

export default Profile