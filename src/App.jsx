// src/App.jsx (FIXED VERSION)
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'

// Import Layouts
import MainLayout from './components/layout/MainLayout'
import AdminLayout from './components/layout/AdminLayout'

// Import Pages
import Home from './pages/customer/Home'
import Products from './pages/customer/Products'
import ProductDetail from './pages/customer/ProductDetail'
import Cart from './pages/customer/Cart'
import Checkout from './pages/customer/Checkout'
import FlashSale from './pages/customer/FlashSale' // ✅ ADD THIS IMPORT
import CustomerLogin from './pages/customer/CustomerLogin'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/Dashboard'
import NotFound from './pages/NotFound'
import OrderConfirmation from './pages/customer/OrderConfirmation' // ✅ ADD THIS IMPORT
import ProductsMgr from './pages/admin/Products'
import Reports from './pages/admin/Reports'
import Settings from './pages/admin/Settings'
import Register from './pages/customer/Register'
import Profile from './pages/customer/Profile'

// Protected Route
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2000,
              success: {
                duration: 2000,
                style: {
                  background: '#10b981',
                  color: '#fff',
                },
              },
              error: {
                duration: 2000,
                style: {
                  background: '#ef4444',
                  color: '#fff',
                },
              },
            }}
          />
          
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<CustomerLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/register" element={<Register />} />

            {/* Customer Routes */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="product/:id" element={<ProductDetail />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="flash-sale" element={<FlashSale />} /> {/* ✅ ADD THIS ROUTE */}
              // Di src/App.jsx, tambahkan route ini:
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              // Di dalam App.jsx, tambahkan routes berikut:
              <Route path="/profile" element={<Profile />} />
            </Route>
            
            {/* Admin Routes - Protected */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<ProductsMgr/>} />
              <Route path="reports" element={<Reports/>} />
              <Route path="settings" element={<Settings/>} />
            </Route>
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App