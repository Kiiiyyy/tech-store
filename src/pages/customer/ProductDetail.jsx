// src/pages/customer/ProductDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShoppingCart, Star, Truck, Shield, ArrowLeft, Package } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import toast from 'react-hot-toast'
import { getProductById } from '../../data/products' // Import dari products.js

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [flashSaleData, setFlashSaleData] = useState(null)
  
  // Load product data
  useEffect(() => {
    const loadProduct = () => {
      setLoading(true)
      
      // Get product by ID from localStorage
      const foundProduct = getProductById(parseInt(id))
      
      if (!foundProduct) {
        toast.error('Product not found')
        navigate('/products')
        return
      }
      
      setProduct(foundProduct)
      
      // Cek apakah produk ini flash sale dari localStorage
      const savedFlashSale = localStorage.getItem('current_flash_sale_product')
      if (savedFlashSale) {
        const data = JSON.parse(savedFlashSale)
        if (data.id === parseInt(id)) {
          setFlashSaleData(data)
        }
      }
      
      setLoading(false)
    }
    
    loadProduct()
  }, [id, navigate])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
        <p className="text-gray-600 mb-6">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Browse Products
        </button>
      </div>
    )
  }

  const isFlashSale = flashSaleData?.isFlashSale || false
  const discount = flashSaleData?.discount || 0
  const discountPrice = flashSaleData?.discountPrice || product.price
  const originalPrice = flashSaleData?.originalPrice || product.price

  const handleAddToCart = () => {
    // Gunakan harga diskon jika flash sale
    const priceToUse = isFlashSale ? discountPrice : product.price
    
    const cartItem = {
      id: product.id,
      name: product.name,
      price: priceToUse,
      image: product.image,
      quantity: quantity,
      ...(isFlashSale && {
        originalPrice: originalPrice,
        discount: discount,
        discountPrice: discountPrice
      })
    }
    
    addToCart(cartItem)
    toast.success(`${quantity} × ${product.name} added to cart!`)
    setQuantity(1)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  // Get stock status
  const getStockStatus = () => {
    if (product.stock === 0) return { label: 'Out of Stock', color: 'text-red-600' }
    if (product.stock <= 5) return { label: 'Low Stock', color: 'text-yellow-600' }
    return { label: 'In Stock', color: 'text-green-600' }
  }

  const stockStatus = getStockStatus()

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center overflow-hidden relative">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x400?text=No+Image'
              }}
            />
            
            {/* Flash Sale Badge */}
            {isFlashSale && (
              <div className="absolute top-6 left-6 z-10">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-lg font-bold">{discount}% OFF</div>
                  <div className="text-xs">FLASH SALE</div>
                </div>
              </div>
            )}
            
            {/* Featured Badge */}
            {product.featured && !isFlashSale && (
              <div className="absolute top-6 left-6 z-10">
                <div className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-bold">FEATURED</div>
                </div>
              </div>
            )}
            
            {/* Stock Badge */}
            {product.stock <= 5 && product.stock > 0 && (
              <div className="absolute top-6 right-6 z-10">
                <div className="bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg">
                  <div className="text-sm font-bold">LOW STOCK</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize">
                {product.category}
              </span>
            </div>
            
            {/* SKU */}
            <div className="text-sm text-gray-600 mt-1">
              SKU: {product.sku || `PROD-${product.id}`}
            </div>
            
            <div className="flex items-center mt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating || 0) ? 'fill-current' : ''
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 ml-2">
                {product.rating || 0} ({product.reviews || 0} reviews)
              </span>
            </div>
          </div>

          {/* Price Section */}
          <div className="space-y-2">
            {isFlashSale ? (
              <>
                <div className="text-4xl font-bold text-gray-900">
                  {formatPrice(discountPrice)}
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-lg text-gray-500 line-through">
                    {formatPrice(originalPrice)}
                  </div>
                  <div className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm font-bold">
                    Save {discount}%
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    Save {formatPrice(originalPrice - discountPrice)}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-4xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">
              {product.description || 'No description available.'}
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center">
                <span className="text-gray-600 w-32">Category:</span>
                <span className="capitalize font-medium">{product.category}</span>
              </div>
              
              <div className="flex items-center">
                <span className="text-gray-600 w-32">Brand:</span>
                <span className="font-medium">{product.brand || 'Unknown'}</span>
              </div>
              
              <div className="flex items-center">
                <span className="text-gray-600 w-32">Stock:</span>
                <span className={`font-medium ${stockStatus.color}`}>
                  {stockStatus.label} ({product.stock} units)
                </span>
              </div>
              
              {product.tags && product.tags.length > 0 && (
                <div className="flex items-start">
                  <span className="text-gray-600 w-32">Tags:</span>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {isFlashSale && (
                <div className="flex items-center">
                  <span className="text-gray-600 w-32">Status:</span>
                  <span className="font-medium text-orange-600">
                    ⚡ Limited Time Offer
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 min-w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors disabled:opacity-50"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full py-3.5 text-white rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center ${
                isFlashSale 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600'
              }`}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              {isFlashSale ? 'Add to Cart (Flash Sale Price)' : 'Add to Cart'}
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Truck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="font-medium">Free Shipping</div>
                <div className="text-sm text-gray-600">On orders over Rp 500,000</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="font-medium">2-Year Warranty</div>
                <div className="text-sm text-gray-600">Quality guarantee</div>
              </div>
            </div>
          </div>
          
          {/* Product Information */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Product Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="font-medium">
                  {product.createdAt ? new Date(product.createdAt).toLocaleDateString('id-ID') : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Updated</p>
                <p className="font-medium">
                  {product.updatedAt ? new Date(product.updatedAt).toLocaleDateString('id-ID') : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail