// src/pages/admin/Settings.jsx
import { useState, useContext, useEffect } from 'react'
import { 
  Lock, 
  Shield, 
  Bell, 
  User,
  Save,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Key,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Users,
  RefreshCw,
  Trash2,
  Edit
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../contexts/AuthContext'

const Settings = () => {
  const { user, changePassword, updateUserProfile, resetDemoPasswords, getAllUsers, updateUserPassword } = useAuth()
  const [activeTab, setActiveTab] = useState('security')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [passwordRequirements, setPasswordRequirements] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  })
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    language: 'id-ID',
    timezone: 'Asia/Jakarta',
    currency: 'IDR'
  })
  
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    orderAlerts: true,
    lowStockAlerts: true,
    marketingEmails: false,
    smsNotifications: true
  })
  
  const [paymentSettings, setPaymentSettings] = useState({
    bankTransfer: true,
    creditCard: true,
    cod: true,
    ewallet: true,
    autoApprove: false,
    paymentTimeout: 24
  })
  
  // User Management State
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserPasswordModal, setShowUserPasswordModal] = useState(false)
  const [userPasswordData, setUserPasswordData] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [showUserPassword, setShowUserPassword] = useState(false)
  const [showUserConfirmPassword, setShowUserConfirmPassword] = useState(false)
  
  // Initialize admin data on component mount
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.fullName || 'Administrator',
        email: user.email || 'admin@techstore.com',
        phone: user.phone || '+62 812 3456 7890',
        language: 'id-ID',
        timezone: 'Asia/Jakarta',
        currency: 'IDR'
      })
    } else {
      // Default admin data
      setProfileData({
        name: 'Administrator',
        email: 'admin@techstore.com',
        phone: '+62 812 3456 7890',
        language: 'id-ID',
        timezone: 'Asia/Jakarta',
        currency: 'IDR'
      })
    }
    
    // Load saved settings
    const storeSettings = JSON.parse(localStorage.getItem('techstore_settings') || '{}')
    if (storeSettings.notifications) {
      setNotificationSettings(storeSettings.notifications)
    }
    if (storeSettings.payment) {
      setPaymentSettings(storeSettings.payment)
    }
    
    // Load users if admin
    if (user?.role === 'admin') {
      loadUsers()
    }
  }, [user])
  
  // Load all users
  const loadUsers = () => {
    const allUsers = getAllUsers()
    setUsers(allUsers)
  }
  
  // Check password strength requirements
  const checkPasswordRequirements = (password) => {
    const requirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }
    setPasswordRequirements(requirements)
    return requirements
  }
  
  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Check password strength for new password
    if (name === 'newPassword') {
      checkPasswordRequirements(value)
    }
  }
  
  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const handleNotificationToggle = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }
  
  const handlePaymentToggle = (setting) => {
    setPaymentSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }
  
  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!passwordData.currentPassword) {
      toast.error('Please enter current password')
      return
    }
    
    if (!passwordData.newPassword) {
      toast.error('Please enter new password')
      return
    }
    
    if (!passwordData.confirmPassword) {
      toast.error('Please confirm new password')
      return
    }
    
    // Check all requirements are met
    const allRequirementsMet = Object.values(passwordRequirements).every(req => req)
    if (!allRequirementsMet) {
      toast.error('Password does not meet all requirements')
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Call changePassword function from AuthContext
      const result = changePassword(
        passwordData.currentPassword,
        passwordData.newPassword,
        passwordData.confirmPassword
      )
      
      if (result && result.success) {
        toast.success('Password updated successfully!')
        
        // Reset form
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
        
        // Reset requirements
        setPasswordRequirements({
          length: false,
          uppercase: false,
          lowercase: false,
          number: false,
          special: false
        })
      } else {
        toast.error(result?.message || 'Failed to update password. Please check your current password.')
      }
    } catch (error) {
      console.error('Password change error:', error)
      toast.error('An error occurred while updating password')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('Please login to update profile')
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Prepare data for update
      const updatedData = {
        fullName: profileData.name,
        email: profileData.email,
        phone: profileData.phone
      }
      
      // Use AuthContext's updateProfile function
      const result = updateUserProfile(updatedData)
      
      if (result && result.success) {
        toast.success('Profile updated successfully!')
      } else {
        toast.error(result?.message || 'Failed to update profile')
      }
    } catch (error) {
      console.error('Profile update error:', error)
      toast.error('An error occurred while updating profile')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const handleNotificationsSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      // Save notification settings to localStorage
      const storeSettings = JSON.parse(localStorage.getItem('techstore_settings') || '{}')
      storeSettings.notifications = notificationSettings
      localStorage.setItem('techstore_settings', JSON.stringify(storeSettings))
      
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Notification settings updated successfully!')
    } catch (error) {
      toast.error('Failed to update notification settings')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const handlePaymentSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      // Save payment settings to localStorage
      const storeSettings = JSON.parse(localStorage.getItem('techstore_settings') || '{}')
      storeSettings.payment = paymentSettings
      localStorage.setItem('techstore_settings', JSON.stringify(storeSettings))
      
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Payment settings updated successfully!')
    } catch (error) {
      toast.error('Failed to update payment settings')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  // Handle reset demo passwords
  const handleResetDemoPasswords = () => {
    const result = resetDemoPasswords()
    if (result) {
      loadUsers()
    }
  }
  
  // Handle open user password modal
  const handleOpenUserPasswordModal = (user) => {
    setSelectedUser(user)
    setUserPasswordData({
      newPassword: '',
      confirmPassword: ''
    })
    setShowUserPasswordModal(true)
  }
  
  // Handle user password change
  const handleUserPasswordChange = (e) => {
    const { name, value } = e.target
    setUserPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  // Handle user password submit
  const handleUserPasswordSubmit = async (e) => {
    e.preventDefault()
    
    if (!selectedUser) {
      toast.error('No user selected')
      return
    }
    
    // Validation
    if (!userPasswordData.newPassword) {
      toast.error('Please enter new password')
      return
    }
    
    if (!userPasswordData.confirmPassword) {
      toast.error('Please confirm new password')
      return
    }
    
    if (userPasswordData.newPassword !== userPasswordData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    
    // Check password strength
    const hasUpperCase = /[A-Z]/.test(userPasswordData.newPassword)
    const hasLowerCase = /[a-z]/.test(userPasswordData.newPassword)
    const hasNumbers = /\d/.test(userPasswordData.newPassword)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(userPasswordData.newPassword)
    
    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
      toast.error('Password must contain uppercase, lowercase, number, and special character')
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Call updateUserPassword function from AuthContext
      const result = updateUserPassword(selectedUser.id, userPasswordData.newPassword)
      
      if (result && result.success) {
        toast.success(`Password for ${selectedUser.username} updated successfully!`)
        
        // Reset form
        setUserPasswordData({
          newPassword: '',
          confirmPassword: ''
        })
        setShowUserPasswordModal(false)
        setSelectedUser(null)
        
        // Reload users
        loadUsers()
      } else {
        toast.error(result?.message || 'Failed to update user password')
      }
    } catch (error) {
      console.error('User password change error:', error)
      toast.error('An error occurred while updating user password')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const passwordStrength = Object.values(passwordRequirements).filter(Boolean).length
  const passwordStrengthLabel = passwordStrength <= 2 ? 'Weak' : passwordStrength <= 4 ? 'Good' : 'Strong'
  const passwordStrengthColor = passwordStrength <= 2 ? 'bg-red-500' : passwordStrength <= 4 ? 'bg-yellow-500' : 'bg-green-500'
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">
          Manage your account settings and preferences
        </p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-64">
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <nav className="space-y-1">
              {[
                { id: 'security', label: 'Security', icon: Lock },
                { id: 'profile', label: 'Profile', icon: User },
                { id: 'users', label: 'User Management', icon: Users },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'payment', label: 'Payment', icon: CreditCard },
                { id: 'general', label: 'General', icon: Globe }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Security Tab - Password Change */}
          {activeTab === 'security' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Change Password</h2>
                  <p className="text-sm text-gray-600">
                    Update your password to keep your account secure
                  </p>
                </div>
              </div>
              
              {/* Current User Info */}
              {user && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Logged in as: <span className="font-semibold">{user.fullName || user.username}</span>
                    {user.role === 'admin' && (
                      <span className="ml-2 px-2 py-1 bg-blue-600 text-white text-xs rounded">Admin</span>
                    )}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Default password for admin is: <span className="font-mono">123</span>
                  </p>
                </div>
              )}
              
              <form onSubmit={handlePasswordSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                      placeholder="Enter current password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                      placeholder="Enter new password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showNewPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  
                  {/* Password Requirements */}
                  {passwordData.newPassword && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Password strength:</span>
                        <span className={`text-sm font-medium ${
                          passwordStrength <= 2 ? 'text-red-600' :
                          passwordStrength <= 4 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {passwordStrengthLabel}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
                        <div 
                          className={`h-full ${passwordStrengthColor} transition-all duration-300`}
                          style={{ width: `${(passwordStrength / 5) * 100}%` }}
                        ></div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div className="flex items-center">
                          {passwordRequirements.length ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                          )}
                          <span className={`text-sm ${passwordRequirements.length ? 'text-green-600' : 'text-gray-500'}`}>
                            At least 8 characters
                          </span>
                        </div>
                        <div className="flex items-center">
                          {passwordRequirements.uppercase ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                          )}
                          <span className={`text-sm ${passwordRequirements.uppercase ? 'text-green-600' : 'text-gray-500'}`}>
                            Uppercase letter
                          </span>
                        </div>
                        <div className="flex items-center">
                          {passwordRequirements.lowercase ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                          )}
                          <span className={`text-sm ${passwordRequirements.lowercase ? 'text-green-600' : 'text-gray-500'}`}>
                            Lowercase letter
                          </span>
                        </div>
                        <div className="flex items-center">
                          {passwordRequirements.number ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                          )}
                          <span className={`text-sm ${passwordRequirements.number ? 'text-green-600' : 'text-gray-500'}`}>
                            Number
                          </span>
                        </div>
                        <div className="flex items-center">
                          {passwordRequirements.special ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                          )}
                          <span className={`text-sm ${passwordRequirements.special ? 'text-green-600' : 'text-gray-500'}`}>
                            Special character
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                        passwordData.newPassword && passwordData.confirmPassword && 
                        passwordData.newPassword !== passwordData.confirmPassword
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                      placeholder="Confirm new password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {passwordData.newPassword && passwordData.confirmPassword && 
                   passwordData.newPassword !== passwordData.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">
                      Passwords do not match
                    </p>
                  )}
                </div>
                
                <div className="pt-4 border-t">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 w-full md:w-auto px-6 py-2 rounded-lg font-medium ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Updating...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Update Password</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
              
              {/* Security Tips */}
              <div className="mt-8 pt-6 border-t">
                <h3 className="font-medium text-gray-900 mb-3">Security Tips</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <Shield className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                    <span>Use a unique password that you don't use elsewhere</span>
                  </li>
                  <li className="flex items-start">
                    <Key className="h-4 w-4 text-blue-500 mr-2 mt-0.5" />
                    <span>Consider using a password manager</span>
                  </li>
                  <li className="flex items-start">
                    <Bell className="h-4 w-4 text-purple-500 mr-2 mt-0.5" />
                    <span>Enable two-factor authentication if available</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
          
          {/* User Management Tab */}
          {activeTab === 'users' && user?.role === 'admin' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">User Management</h2>
                    <p className="text-sm text-gray-600">
                      Manage user accounts and reset passwords
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleResetDemoPasswords}
                  className="flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Reset Demo Passwords</span>
                </button>
              </div>
              
              {/* Users Table */}
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Username
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Full Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((userItem) => (
                      <tr key={userItem.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="text-sm font-medium text-gray-900">
                              {userItem.username}
                              {userItem.username === 'admin' && (
                                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Admin</span>
                              )}
                              {userItem.username === 'customer' && (
                                <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Demo</span>
                              )}
                              {userItem.username === 'user' && (
                                <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Demo</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{userItem.fullName}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{userItem.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            userItem.role === 'admin' 
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {userItem.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(userItem.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleOpenUserPasswordModal(userItem)}
                              className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                            >
                              <Key className="h-4 w-4" />
                              <span>Change Password</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">User Management Information</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Admin can change passwords for all users including demo accounts</li>
                  <li>• Demo users (customer, user) have default password: 123</li>
                  <li>• Use "Reset Demo Passwords" to restore all demo passwords to "123"</li>
                  <li>• Regular users can only change their own password from Security tab</li>
                </ul>
              </div>
            </div>
          )}
          
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Profile Settings</h2>
                  <p className="text-sm text-gray-600">
                    Update your personal information
                  </p>
                </div>
              </div>
              
              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Currency
                    </label>
                    <select
                      name="currency"
                      value={profileData.currency}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="IDR">IDR - Indonesian Rupiah</option>
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="SGD">SGD - Singapore Dollar</option>
                    </select>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 px-6 py-2 rounded-lg font-medium ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
          
          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Bell className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Notification Settings</h2>
                  <p className="text-sm text-gray-600">
                    Configure how you receive notifications
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">Email Notifications</h3>
                    <p className="text-sm text-gray-600">Receive important updates via email</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle('emailNotifications')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      notificationSettings.emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notificationSettings.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">Order Alerts</h3>
                    <p className="text-sm text-gray-600">Get notified about new orders</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle('orderAlerts')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      notificationSettings.orderAlerts ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notificationSettings.orderAlerts ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">Low Stock Alerts</h3>
                    <p className="text-sm text-gray-600">Receive alerts when stock is low</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle('lowStockAlerts')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      notificationSettings.lowStockAlerts ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notificationSettings.lowStockAlerts ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">Marketing Emails</h3>
                    <p className="text-sm text-gray-600">Receive promotional emails</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle('marketingEmails')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      notificationSettings.marketingEmails ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notificationSettings.marketingEmails ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">SMS Notifications</h3>
                    <p className="text-sm text-gray-600">Receive SMS alerts</p>
                  </div>
                  <button
                    onClick={() => handleNotificationToggle('smsNotifications')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                      notificationSettings.smsNotifications ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        notificationSettings.smsNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
              
              <div className="pt-6 mt-6 border-t">
                <button
                  onClick={handleNotificationsSubmit}
                  disabled={isSubmitting}
                  className={`flex items-center justify-center space-x-2 px-6 py-2 rounded-lg font-medium ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Save Notification Settings</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
          
          {/* Payment Tab */}
          {activeTab === 'payment' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Payment Settings</h2>
                  <p className="text-sm text-gray-600">
                    Configure payment methods and preferences
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-4">Payment Methods</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded">
                          <CreditCard className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Bank Transfer</h4>
                          <p className="text-sm text-gray-600">Manual bank transfer</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePaymentToggle('bankTransfer')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          paymentSettings.bankTransfer ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            paymentSettings.bankTransfer ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-green-100 rounded">
                          <CreditCard className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Credit Card</h4>
                          <p className="text-sm text-gray-600">Visa, Mastercard, etc.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePaymentToggle('creditCard')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          paymentSettings.creditCard ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            paymentSettings.creditCard ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-yellow-100 rounded">
                          <CreditCard className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Cash on Delivery</h4>
                          <p className="text-sm text-gray-600">Pay when receiving</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePaymentToggle('cod')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          paymentSettings.cod ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            paymentSettings.cod ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-purple-100 rounded">
                          <CreditCard className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">E-Wallet</h4>
                          <p className="text-sm text-gray-600">Digital wallet payments</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePaymentToggle('ewallet')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          paymentSettings.ewallet ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            paymentSettings.ewallet ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-6">
                  <h3 className="font-medium text-gray-900 mb-4">Payment Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium">Auto Approve Payments</h4>
                        <p className="text-sm text-gray-600">Automatically approve payments when received</p>
                      </div>
                      <button
                        onClick={() => handlePaymentToggle('autoApprove')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                          paymentSettings.autoApprove ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            paymentSettings.autoApprove ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Timeout (Hours)
                      </label>
                      <div className="flex items-center space-x-4">
                        <input
                          type="range"
                          min="1"
                          max="72"
                          value={paymentSettings.paymentTimeout}
                          onChange={(e) => setPaymentSettings(prev => ({
                            ...prev,
                            paymentTimeout: parseInt(e.target.value)
                          }))}
                          className="w-full"
                        />
                        <span className="text-sm font-medium text-gray-900">
                          {paymentSettings.paymentTimeout} hours
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Time before pending payments are automatically cancelled
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 mt-6 border-t">
                  <button
                    onClick={handlePaymentSubmit}
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 px-6 py-2 rounded-lg font-medium ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Save Payment Settings</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">General Settings</h2>
                  <p className="text-sm text-gray-600">
                    Configure general application settings
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Language
                    </label>
                    <select
                      name="language"
                      value={profileData.language}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="id-ID">Bahasa Indonesia</option>
                      <option value="en-US">English (US)</option>
                      <option value="en-GB">English (UK)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timezone
                    </label>
                    <select
                      name="timezone"
                      value={profileData.timezone}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Asia/Jakarta">Jakarta (GMT+7)</option>
                      <option value="Asia/Singapore">Singapore (GMT+8)</option>
                      <option value="Asia/Tokyo">Tokyo (GMT+9)</option>
                      <option value="America/New_York">New York (GMT-5)</option>
                    </select>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <button
                    onClick={handleProfileSubmit}
                    disabled={isSubmitting}
                    className={`flex items-center justify-center space-x-2 px-6 py-2 rounded-lg font-medium ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>Save General Settings</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* User Password Change Modal */}
      {showUserPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Change Password for {selectedUser?.username}
                </h3>
                <button
                  onClick={() => setShowUserPasswordModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleUserPasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showUserPassword ? 'text' : 'password'}
                      name="newPassword"
                      value={userPasswordData.newPassword}
                      onChange={handleUserPasswordChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
                      placeholder="Enter new password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowUserPassword(!showUserPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showUserPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Password must contain uppercase, lowercase, number, and special character
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showUserConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={userPasswordData.confirmPassword}
                      onChange={handleUserPasswordChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10 ${
                        userPasswordData.newPassword && userPasswordData.confirmPassword && 
                        userPasswordData.newPassword !== userPasswordData.confirmPassword
                          ? 'border-red-500'
                          : 'border-gray-300'
                      }`}
                      placeholder="Confirm new password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowUserConfirmPassword(!showUserConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showUserConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {userPasswordData.newPassword && userPasswordData.confirmPassword && 
                   userPasswordData.newPassword !== userPasswordData.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">
                      Passwords do not match
                    </p>
                  )}
                </div>
                
                <div className="pt-4 border-t">
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowUserPasswordModal(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium ${
                        isSubmitting
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mx-auto"></div>
                        </>
                      ) : (
                        'Update Password'
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings