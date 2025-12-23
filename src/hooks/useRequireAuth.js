// src/hooks/useRequireAuth.js (NEW FILE)
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'

export const useRequireAuth = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)

  const requireAuth = (action, redirectPath = null) => {
    if (!user) {
      toast.error('Please login first')
      setShowLoginPrompt(true)
      return false
    }
    
    return true
  }

  const handleLoginSuccess = () => {
    setShowLoginPrompt(false)
    // Optionally execute the action after login
  }

  return {
    requireAuth,
    showLoginPrompt,
    setShowLoginPrompt,
    handleLoginSuccess
  }
}