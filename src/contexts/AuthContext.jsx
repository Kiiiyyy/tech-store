// src/contexts/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for existing session
    const storedUser = localStorage.getItem('techstore_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('techstore_user')
      }
    }
    setLoading(false)
  }, [])

  // Get all registered users and ensure demo users exist
  const getRegisteredUsers = () => {
    let users = JSON.parse(localStorage.getItem('techstore_registered_users') || '[]')
    
    // Demo users data - always ensure these exist
    const demoUsers = [
      {
        id: 'admin_001',
        username: 'admin',
        password: '123',
        email: 'admin@techstore.com',
        fullName: 'Administrator',
        phone: '+62 812 3456 7890',
        role: 'admin',
        createdAt: new Date().toISOString(),
        address: '',
        orders: [],
        wishlist: []
      },
      {
        id: 'cust_001',
        username: 'customer',
        password: '123',
        email: 'customer@example.com',
        fullName: 'John Customer',
        phone: '+62 811 2222 3333',
        role: 'customer',
        createdAt: new Date().toISOString(),
        address: 'Jakarta, Indonesia',
        orders: [],
        wishlist: []
      },
      {
        id: 'cust_002',
        username: 'user',
        password: '123',
        email: 'user@example.com',
        fullName: 'Jane User',
        phone: '+62 822 3333 4444',
        role: 'customer',
        createdAt: new Date().toISOString(),
        address: 'Surabaya, Indonesia',
        orders: [],
        wishlist: []
      }
    ]
    
    // Check if demo users already exist, if not add them
    demoUsers.forEach(demoUser => {
      const userExists = users.some(u => u.username === demoUser.username)
      if (!userExists) {
        users.push(demoUser)
      } else {
        // Update demo user if exists but ensure password is '123'
        const index = users.findIndex(u => u.username === demoUser.username)
        if (index !== -1) {
          users[index] = {
            ...users[index],
            password: '123', // Always ensure password is '123'
            ...demoUser,
            id: users[index].id // Preserve existing ID
          }
        }
      }
    })
    
    // Save updated users list
    localStorage.setItem('techstore_registered_users', JSON.stringify(users))
    
    return users
  }

  // Get all users (for admin)
  const getAllUsers = () => {
    return getRegisteredUsers()
  }

  // Save registered users
  const saveRegisteredUsers = (users) => {
    localStorage.setItem('techstore_registered_users', JSON.stringify(users))
  }

  // Admin function to update any user's password
  const updateUserPassword = (userId, newPassword) => {
    if (!user || user.role !== 'admin') {
      return { success: false, message: 'Admin access required' }
    }
    
    const registeredUsers = getRegisteredUsers()
    const userIndex = registeredUsers.findIndex(u => u.id === userId)
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found' }
    }
    
    // Update password
    registeredUsers[userIndex].password = newPassword
    saveRegisteredUsers(registeredUsers)
    
    toast.success(`Password updated for ${registeredUsers[userIndex].username}`)
    return { success: true }
  }

  const login = (username, password, isAdminLogin = false) => {
    console.log('Login attempt:', { username, password, isAdminLogin })
    
    // Get all users (including demo users)
    const registeredUsers = getRegisteredUsers()
    
    // Check if user exists
    const foundUser = registeredUsers.find(u => 
      (u.username === username || u.email === username) && u.password === password
    )
    
    if (foundUser) {
      // Remove password from user object for security
      const { password: _, ...userData } = foundUser
      setUser(userData)
      localStorage.setItem('techstore_user', JSON.stringify(userData))
      
      if (foundUser.role === 'admin') {
        toast.success('Admin login successful!')
        return { success: true, role: 'admin', redirect: '/admin/dashboard' }
      } else {
        toast.success('Login successful!')
        return { success: true, role: 'customer', redirect: '/' }
      }
    }
    
    return { success: false, message: 'Invalid username or password' }
  }

  const register = (userData) => {
    const { username, password, confirmPassword, email, fullName, phone } = userData
    
    // Validation
    if (!username || !password || !email || !fullName) {
      return { success: false, message: 'Please fill all required fields' }
    }
    
    if (password !== confirmPassword) {
      return { success: false, message: 'Passwords do not match' }
    }
    
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' }
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { success: false, message: 'Please enter a valid email address' }
    }
    
    const registeredUsers = getRegisteredUsers()
    
    // Check if username or email already exists (exclude demo users)
    const userExists = registeredUsers.some(u => 
      (u.username.toLowerCase() === username.toLowerCase() || 
       u.email.toLowerCase() === email.toLowerCase()) &&
      !['admin', 'customer', 'user'].includes(u.username) // Allow demo users
    )
    
    if (userExists) {
      return { success: false, message: 'Username or email already exists' }
    }
    
    // Create new user
    const newUser = {
      id: `cust_${Date.now()}`,
      username: username.trim(),
      password: password,
      email: email.trim(),
      fullName: fullName.trim(),
      phone: phone?.trim() || '',
      role: 'customer',
      createdAt: new Date().toISOString(),
      address: '',
      orders: [],
      wishlist: []
    }
    
    // Save to registered users
    registeredUsers.push(newUser)
    saveRegisteredUsers(registeredUsers)
    
    // Auto login after registration
    const loginResult = login(username, password, false)
    
    if (loginResult.success) {
      toast.success('Account created successfully! Welcome to TechStore')
    }
    
    return loginResult
  }

  const updateProfile = (updatedData) => {
    if (!user) {
      return { success: false, message: 'No user logged in' }
    }
    
    const registeredUsers = getRegisteredUsers()
    const userIndex = registeredUsers.findIndex(u => u.id === user.id)
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found in database' }
    }
    
    // For demo users, don't allow changing username
    const isDemoUser = ['admin', 'customer', 'user'].includes(registeredUsers[userIndex].username)
    if (isDemoUser && updatedData.username && updatedData.username !== registeredUsers[userIndex].username) {
      return { success: false, message: 'Cannot change username for demo account' }
    }
    
    // Update user data
    registeredUsers[userIndex] = { 
      ...registeredUsers[userIndex], 
      ...updatedData,
      // Preserve password if not provided
      password: registeredUsers[userIndex].password
    }
    
    saveRegisteredUsers(registeredUsers)
    
    // Update current session
    const updatedUser = { ...user, ...updatedData }
    setUser(updatedUser)
    localStorage.setItem('techstore_user', JSON.stringify(updatedUser))
    
    toast.success('Profile updated successfully!')
    return { success: true, user: updatedUser }
  }

  const updateUserProfile = (updatedData) => {
    return updateProfile(updatedData)
  }

  const changePassword = (currentPassword, newPassword, confirmPassword) => {
    if (!user) {
      return { success: false, message: 'No user logged in' }
    }
    
    // Validation
    if (newPassword !== confirmPassword) {
      return { success: false, message: 'New passwords do not match' }
    }
    
    if (newPassword.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' }
    }
    
    // Check password strength
    const hasUpperCase = /[A-Z]/.test(newPassword)
    const hasLowerCase = /[a-z]/.test(newPassword)
    const hasNumbers = /\d/.test(newPassword)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword)
    
    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
      return { 
        success: false, 
        message: 'Password must contain uppercase, lowercase, number, and special character' 
      }
    }
    
    const registeredUsers = getRegisteredUsers()
    const userIndex = registeredUsers.findIndex(u => u.id === user.id)
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found in database' }
    }
    
    // Verify current password
    if (registeredUsers[userIndex].password !== currentPassword) {
      return { success: false, message: 'Current password is incorrect' }
    }
    
    // Update password
    registeredUsers[userIndex].password = newPassword
    saveRegisteredUsers(registeredUsers)
    
    toast.success('Password changed successfully!')
    return { success: true }
  }

  const getUserOrders = () => {
    if (!user) return []
    
    const orders = JSON.parse(localStorage.getItem('techstore_orders') || '[]')
    return orders.filter(order => order.userId === user.id)
  }

  const addToWishlist = (productId) => {
    if (!user) return { success: false, message: 'Please login first' }
    
    const registeredUsers = getRegisteredUsers()
    const userIndex = registeredUsers.findIndex(u => u.id === user.id)
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found' }
    }
    
    const wishlist = registeredUsers[userIndex].wishlist || []
    if (!wishlist.includes(productId)) {
      wishlist.push(productId)
    }
    
    registeredUsers[userIndex].wishlist = wishlist
    saveRegisteredUsers(registeredUsers)
    
    // Update current session
    const updatedUser = { 
      ...user, 
      wishlist: [...wishlist] 
    }
    setUser(updatedUser)
    localStorage.setItem('techstore_user', JSON.stringify(updatedUser))
    
    return { success: true }
  }

  const removeFromWishlist = (productId) => {
    if (!user) return { success: false, message: 'Please login first' }
    
    const registeredUsers = getRegisteredUsers()
    const userIndex = registeredUsers.findIndex(u => u.id === user.id)
    
    if (userIndex === -1) {
      return { success: false, message: 'User not found' }
    }
    
    const wishlist = (registeredUsers[userIndex].wishlist || []).filter(id => id !== productId)
    registeredUsers[userIndex].wishlist = wishlist
    saveRegisteredUsers(registeredUsers)
    
    // Update current session
    const updatedUser = { 
      ...user, 
      wishlist: [...wishlist] 
    }
    setUser(updatedUser)
    localStorage.setItem('techstore_user', JSON.stringify(updatedUser))
    
    return { success: true }
  }

  // Function to reset demo users password to '123'
  const resetDemoPasswords = () => {
    const registeredUsers = getRegisteredUsers()
    const demoUsernames = ['admin', 'customer', 'user']
    
    let updated = false
    registeredUsers.forEach((user, index) => {
      if (demoUsernames.includes(user.username) && user.password !== '123') {
        registeredUsers[index].password = '123'
        updated = true
      }
    })
    
    if (updated) {
      saveRegisteredUsers(registeredUsers)
      toast.success('Demo users passwords reset to "123"')
    }
    
    return updated
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('techstore_user')
    toast.success('Logged out successfully')
  }

  const value = {
    user,
    login,
    register,
    updateProfile,
    updateUserProfile,
    changePassword,
    updateUserPassword,
    getAllUsers,
    getUserOrders,
    addToWishlist,
    removeFromWishlist,
    logout,
    resetDemoPasswords,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}