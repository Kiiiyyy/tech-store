// src/pages/admin/AdminLogin.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'
import { LogIn, Shield, User, Lock } from 'lucide-react'

const AdminLogin = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Call login with isAdminLogin = true
    const result = login(username, password, true)

    console.log('Login result:', result)

    if (result.success) {
      if (result.role === 'admin') {
        // Redirect to admin dashboard
        navigate('/admin/dashboard')
      } else {
        toast.error('You are not authorized as admin')
      }
    } else {
      toast.error(result.message)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-blue-800 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
            <p className="text-gray-300">Restricted Access - Admin Only</p>
          </div>

          {/* Login Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Admin Username
                  </div>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Enter admin username"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center">
                    <Lock className="h-4 w-4 mr-2" />
                    Admin Password
                  </div>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Enter admin password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-gray-800 to-blue-800 text-white font-medium rounded-lg hover:from-gray-900 hover:to-blue-900 transition-all disabled:opacity-50 flex items-center justify-center"
              >
                <LogIn className="h-5 w-5 mr-2" />
                {loading ? 'Signing in...' : 'Sign in as Admin'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Demo Credentials for Admin:
                </p>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Username:</span>
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">admin</code>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Password:</span>
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">123</code>
                  </div>
                </div>
                
                <p className="mt-6 text-sm text-gray-600">
                  Not an admin?{' '}
                  <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                    Go to Customer Login
                  </Link>
                </p>
                
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Warning: This portal is for authorized personnel only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin