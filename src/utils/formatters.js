// Format currency in Indonesian Rupiah
export const formatRupiah = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount)
  }
  
  // Format date in Indonesian format
  export const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }
  
  // Truncate text with ellipsis
  export const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }
  
  // Calculate cart totals
  export const calculateCartTotals = (cartItems) => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const tax = subtotal * 0.11 // 11% PPN
    const shipping = subtotal > 500000 ? 0 : 25000
    const grandTotal = subtotal + tax + shipping
  
    return {
      subtotal,
      tax,
      shipping,
      grandTotal
    }
  }