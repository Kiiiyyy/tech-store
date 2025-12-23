// src/components/auth/LoginPromptModal.jsx (NEW FILE)
import { useState } from 'react'
import { LogIn, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const LoginPromptModal = ({ isOpen, onClose, message = "Please login to continue" }) => {
  const location = useLocation()
  
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-black bg-opacity-50" 
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-sm sm:w-full">
          <div className="bg-white px-6 py-8">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full">
                <LogIn className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
              Login Required
            </h3>
            
            <p className="text-gray-600 text-center mb-8">
              {message}
            </p>

            <div className="space-y-4">
              <Link
                to="/login"
                state={{ from: location.pathname }}
                onClick={onClose}
                className="block w-full py-3 bg-blue-600 text-white text-center rounded-lg font-medium hover:bg-blue-700"
              >
                Login Now
              </Link>
              
              <Link
                to="/"
                onClick={onClose}
                className="block w-full py-3 border border-gray-300 text-gray-700 text-center rounded-lg font-medium hover:bg-gray-50"
              >
                Continue Browsing
              </Link>
            </div>
            
            <p className="text-sm text-gray-500 text-center mt-6">
              Don't have an account? Use{' '}
              <span className="font-medium text-blue-600">user / 123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPromptModal