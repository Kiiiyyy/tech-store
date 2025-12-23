// src/pages/admin/ManageProducts.jsx
import { useState, useEffect, lazy, Suspense } from 'react'
import { Search, Edit, Trash2, Plus, Filter } from 'lucide-react'
import { products } from '../../data/products'

// Lazy load components
const LazyImage = lazy(() => Promise.resolve({
  default: ({ src, alt, className }) => (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  )
}))

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading products...</p>
    </div>
  </div>
)

const ManageProducts = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [imageLoading, setImageLoading] = useState({})

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const categories = ['all', ...new Set(products.map(p => p.category))]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleEdit = (productId) => {
    alert(`Edit product ${productId} - This would open edit modal in real implementation`)
  }

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      alert(`Delete product ${productId} - This would call API in real implementation`)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: price >= 1000000 ? 'compact' : 'standard',
      minimumFractionDigits: 0,
      maximumFractionDigits: price >= 1000000 ? 1 : 0
    }).format(price)
  }

  const handleImageLoad = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  const handleImageError = (id) => {
    setImageLoading(prev => ({ ...prev, [id]: false }))
  }

  return (
    <div className="space-y-4 xs:space-y-6">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 xs:gap-4">
        <div>
          <h1 className="text-xl xs:text-2xl font-bold text-gray-900">Manage Products</h1>
          <p className="text-gray-600 text-sm xs:text-base">
            {filteredProducts.length} products found
          </p>
        </div>
        <button className="flex items-center justify-center space-x-1 xs:space-x-2 bg-blue-600 text-white px-3 xs:px-4 py-1.5 xs:py-2 rounded-lg hover:bg-blue-700 text-sm xs:text-base">
          <Plus className="h-4 w-4 xs:h-5 xs:w-5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-3 xs:p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3 xs:gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-2 xs:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 xs:h-5 xs:w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-7 xs:pl-9 sm:pl-10 pr-3 xs:pr-4 py-1.5 xs:py-2 border border-gray-300 rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 xs:space-x-4">
            <div className="flex items-center space-x-1 xs:space-x-2">
              <Filter className="h-4 w-4 xs:h-5 xs:w-5 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View: Product Cards */}
      {isMobile ? (
        <Suspense fallback={<LoadingFallback />}>
          <div className="space-y-3 xs:space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow p-3 xs:p-4">
                <div className="flex items-start space-x-3 xs:space-x-4">
                  <div className="relative h-16 w-16 xs:h-20 xs:w-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    {imageLoading[product.id] !== false && (
                      <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                    )}
                    <LazyImage
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                      onLoad={() => handleImageLoad(product.id)}
                      onError={() => handleImageError(product.id)}
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-gray-900 text-sm xs:text-base truncate">
                        {product.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleEdit(product.id)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit className="h-3 w-3 xs:h-4 xs:w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="h-3 w-3 xs:h-4 xs:w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-xs xs:text-sm text-gray-600 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="px-1.5 xs:px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-800 rounded-full capitalize">
                        {product.category}
                      </span>
                      <span className="text-xs xs:text-sm font-medium">
                        {formatPrice(product.price)}
                      </span>
                      <span className={`px-1.5 xs:px-2 py-0.5 text-xs font-medium rounded-full ${
                        product.stock > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        Stock: {product.stock}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </Suspense>
      ) : (
        // Desktop View: Products Table
        <Suspense fallback={<LoadingFallback />}>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 xs:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-4 xs:px-6 py-4">
                        <div className="flex items-center min-w-0">
                          <div className="relative h-10 w-10 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden mr-3">
                            {imageLoading[product.id] !== false && (
                              <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                            )}
                            <LazyImage
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover"
                              onLoad={() => handleImageLoad(product.id)}
                              onError={() => handleImageError(product.id)}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-gray-900 text-sm xs:text-base truncate">
                              {product.name}
                            </div>
                            <div className="text-xs xs:text-sm text-gray-500 truncate max-w-xs">
                              {product.description.substring(0, 50)}...
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 xs:px-6 py-4">
                        <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full capitalize">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-4 xs:px-6 py-4">
                        <div className="font-medium text-sm xs:text-base">
                          {formatPrice(product.price)}
                        </div>
                      </td>
                      <td className="px-4 xs:px-6 py-4">
                        <div className="font-medium text-sm xs:text-base">{product.stock}</div>
                      </td>
                      <td className="px-4 xs:px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          product.stock > 0 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-4 xs:px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(product.id)}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4 xs:h-5 xs:w-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4 xs:h-5 xs:w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </Suspense>
      )}

      {/* Stats Summary */}
      {!isMobile && (
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 xs:gap-4">
          <div className="bg-white rounded-lg shadow p-3 xs:p-4">
            <div className="text-xs xs:text-sm text-gray-600 mb-1">Total Products</div>
            <div className="text-xl xs:text-2xl font-bold text-gray-900">{products.length}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 xs:p-4">
            <div className="text-xs xs:text-sm text-gray-600 mb-1">In Stock</div>
            <div className="text-xl xs:text-2xl font-bold text-green-600">
              {products.filter(p => p.stock > 0).length}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 xs:p-4">
            <div className="text-xs xs:text-sm text-gray-600 mb-1">Out of Stock</div>
            <div className="text-xl xs:text-2xl font-bold text-red-600">
              {products.filter(p => p.stock === 0).length}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-3 xs:p-4">
            <div className="text-xs xs:text-sm text-gray-600 mb-1">Categories</div>
            <div className="text-xl xs:text-2xl font-bold text-blue-600">
              {categories.length - 1}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageProducts