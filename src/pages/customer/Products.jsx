// src/pages/customer/Products.jsx
import { useState, useEffect, useMemo, lazy, Suspense } from 'react'
import { Search, Filter, X } from 'lucide-react'
import { getProducts, getCategories, getBrands } from '../../data/products'

// Lazy load ProductCard
const ProductCard = lazy(() => import('../../components/customer/ProductCard'))

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState([0, 50000000])
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  // Deteksi ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Load data on component mount
  useEffect(() => {
    const loadData = () => {
      setLoading(true)
      
      // Get products from localStorage
      const allProducts = getProducts()
      setProducts(allProducts)
      
      // Get categories with counts
      const categoriesWithCount = getCategories()
      setCategories(categoriesWithCount)
      
      // Get brands
      const allBrands = getBrands()
      setBrands(allBrands)
      
      setLoading(false)
    }
    
    loadData()
  }, [])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    if (loading) return []
    
    let result = [...products]

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.tags?.some(tag => tag.toLowerCase().includes(term)) ||
        product.brand.toLowerCase().includes(term)
      )
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory)
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      result = result.filter(product => selectedBrands.includes(product.brand))
    }

    // Filter by price range
    result = result.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Sort products
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        break
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0))
        break
      default: // featured
        result.sort((a, b) => {
          if (a.featured && !b.featured) return -1
          if (!a.featured && b.featured) return 1
          return 0
        })
    }

    return result
  }, [products, searchTerm, selectedCategory, selectedBrands, priceRange, sortBy, loading])

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('all')
    setSelectedBrands([])
    setPriceRange([0, 50000000])
    setSortBy('featured')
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

  // Loading fallback
  const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    </div>
  )

  const ProductCardFallback = () => (
    <div className="bg-white rounded-lg shadow p-4 animate-pulse">
      <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
      <div className="h-6 bg-gray-200 rounded mb-2 w-1/2"></div>
    </div>
  )

  if (loading) {
    return <LoadingFallback />
  }

  return (
    <div className="space-y-4 xs:space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 xs:gap-4">
        <div>
          <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1 xs:mt-2 text-sm xs:text-base">
            Discover {filteredProducts.length} amazing tech products
          </p>
        </div>
        
        <div className="flex items-center space-x-2 xs:space-x-3 sm:space-x-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-56 lg:w-64">
            <Search className="absolute left-2 xs:left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 xs:h-5 xs:w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="pl-7 xs:pl-9 sm:pl-10 pr-3 xs:pr-4 py-1.5 xs:py-2 border border-gray-300 rounded-lg w-full focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm xs:text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="p-1.5 xs:p-2 border rounded-lg hover:bg-gray-50 transition-colors md:hidden"
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter className="h-4 w-4 xs:h-5 xs:w-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-3 xs:gap-4 sm:gap-6">
        {/* Mobile Filter Modal */}
        {showFilters && isMobile && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
            <div className="absolute inset-0" onClick={() => setShowFilters(false)}></div>
            <div className="absolute right-0 top-0 h-full w-3/4 max-w-sm bg-white shadow-xl overflow-y-auto">
              <div className="p-4 xs:p-6">
                <div className="flex items-center justify-between mb-4 xs:mb-6">
                  <h3 className="font-semibold text-lg xs:text-xl">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-1 xs:p-2 hover:bg-gray-100 rounded-lg"
                    aria-label="Close filters"
                  >
                    <X className="h-5 w-5 xs:h-6 xs:w-6" />
                  </button>
                </div>
                <MobileFilterContent
                  categories={categories}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  brands={brands}
                  selectedBrands={selectedBrands}
                  toggleBrand={toggleBrand}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  formatPrice={formatPrice}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  clearFilters={clearFilters}
                />
              </div>
            </div>
          </div>
        )}

        {/* Filters Sidebar - Desktop */}
        <div className={`${isMobile ? 'hidden' : 'hidden lg:block lg:w-64 xl:w-72'}`}>
          <div className="bg-white rounded-lg xs:rounded-xl shadow p-4 xs:p-5 sm:p-6 space-y-4 xs:space-y-5 sm:space-y-6 sticky top-4 xs:top-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base xs:text-lg">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-xs xs:text-sm text-blue-600 hover:text-blue-700"
              >
                Clear all
              </button>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-medium mb-2 xs:mb-3 text-sm xs:text-base">Categories</h4>
              <div className="space-y-1 xs:space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center justify-between w-full px-2 xs:px-3 py-1.5 xs:py-2 rounded-lg text-left transition-colors text-xs xs:text-sm ${
                      selectedCategory === category.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="truncate">{category.name}</span>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4 className="font-medium mb-2 xs:mb-3 text-sm xs:text-base">Brands</h4>
              <div className="space-y-1.5 xs:space-y-2 max-h-40 xs:max-h-48 overflow-y-auto pr-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex items-center space-x-2 xs:space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="h-3 w-3 xs:h-4 xs:w-4 text-blue-600 rounded"
                    />
                    <span className="text-xs xs:text-sm truncate">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-medium mb-2 xs:mb-3 text-sm xs:text-base">
                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </h4>
              <div className="space-y-2 xs:space-y-3 sm:space-y-4">
                <input
                  type="range"
                  min="0"
                  max="50000000"
                  step="1000000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-1.5 xs:h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs xs:text-sm text-gray-600">
                  <span>Rp 0</span>
                  <span>Rp 50M</span>
                </div>
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <h4 className="font-medium mb-2 xs:mb-3 text-sm xs:text-base">Sort By</h4>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-2 xs:px-3 py-1.5 xs:py-2 border border-gray-300 rounded-lg focus:ring-1 xs:focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs xs:text-sm"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Active Filters */}
          {(selectedCategory !== 'all' || selectedBrands.length > 0 || searchTerm) && (
            <div className="bg-white rounded-lg shadow p-3 xs:p-4 mb-4 xs:mb-6">
              <div className="flex flex-wrap gap-1.5 xs:gap-2">
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center px-2 xs:px-3 py-0.5 xs:py-1 bg-blue-100 text-blue-800 rounded-full text-xs xs:text-sm">
                    Category: {categories.find(c => c.id === selectedCategory)?.name}
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className="ml-1 xs:ml-2 hover:text-blue-900"
                      aria-label={`Remove ${categories.find(c => c.id === selectedCategory)?.name} filter`}
                    >
                      <X className="h-2.5 w-2.5 xs:h-3 xs:w-3" />
                    </button>
                  </span>
                )}
                
                {selectedBrands.map((brand) => (
                  <span key={brand} className="inline-flex items-center px-2 xs:px-3 py-0.5 xs:py-1 bg-green-100 text-green-800 rounded-full text-xs xs:text-sm">
                    Brand: {brand}
                    <button
                      onClick={() => toggleBrand(brand)}
                      className="ml-1 xs:ml-2 hover:text-green-900"
                      aria-label={`Remove ${brand} filter`}
                    >
                      <X className="h-2.5 w-2.5 xs:h-3 xs:w-3" />
                    </button>
                  </span>
                ))}
                
                {searchTerm && (
                  <span className="inline-flex items-center px-2 xs:px-3 py-0.5 xs:py-1 bg-purple-100 text-purple-800 rounded-full text-xs xs:text-sm">
                    Search: {searchTerm}
                    <button
                      onClick={() => setSearchTerm('')}
                      className="ml-1 xs:ml-2 hover:text-purple-900"
                      aria-label="Clear search"
                    >
                      <X className="h-2.5 w-2.5 xs:h-3 xs:w-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Results Info */}
          <div className="flex items-center justify-between mb-3 xs:mb-4">
            <p className="text-sm xs:text-base text-gray-600">
              Showing <span className="font-semibold">{filteredProducts.length}</span> products
            </p>
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden inline-flex items-center px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter className="h-3 w-3 mr-1.5" />
              Filters
            </button>
          </div>

          {/* Products */}
          <Suspense fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ProductCardFallback key={i} />
              ))}
            </div>
          }>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 xs:gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6 xs:p-8 sm:p-12 text-center">
                <Search className="h-8 w-8 xs:h-10 xs:w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 xs:mb-4" />
                <h3 className="text-base xs:text-lg sm:text-xl font-semibold text-gray-900 mb-1 xs:mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-4 xs:mb-6 text-sm xs:text-base">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 xs:px-5 sm:px-6 py-1.5 xs:py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs xs:text-sm sm:text-base"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

// Mobile Filter Component
const MobileFilterContent = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  brands,
  selectedBrands,
  toggleBrand,
  priceRange,
  setPriceRange,
  formatPrice,
  sortBy,
  setSortBy,
  clearFilters
}) => (
  <div className="space-y-6">
    {/* Categories */}
    <div>
      <h4 className="font-medium mb-3 text-base">Categories</h4>
      <div className="grid grid-cols-2 gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex flex-col items-center justify-center p-3 rounded-lg transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-50 text-blue-600 border-2 border-blue-200'
                : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <span className="font-medium text-sm">{category.name}</span>
            <span className="text-xs text-gray-500 mt-1">{category.count} items</span>
          </button>
        ))}
      </div>
    </div>

    {/* Brands */}
    <div>
      <h4 className="font-medium mb-3 text-base">Brands</h4>
      <div className="grid grid-cols-2 gap-2">
        {brands.map((brand) => (
          <label key={brand} className="flex items-center space-x-2 cursor-pointer p-2 hover:bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => toggleBrand(brand)}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <span className="text-sm">{brand}</span>
          </label>
        ))}
      </div>
    </div>

    {/* Price Range */}
    <div>
      <h4 className="font-medium mb-3 text-base">
        Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
      </h4>
      <div className="space-y-4">
        <input
          type="range"
          min="0"
          max="50000000"
          step="1000000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>Rp 0</span>
          <span>Rp 50M</span>
        </div>
      </div>
    </div>

    {/* Sort Options */}
    <div>
      <h4 className="font-medium mb-3 text-base">Sort By</h4>
      <div className="grid grid-cols-2 gap-2">
        {[
          { value: 'featured', label: 'Featured' },
          { value: 'newest', label: 'Newest' },
          { value: 'price-low', label: 'Price: Low' },
          { value: 'price-high', label: 'Price: High' },
          { value: 'rating', label: 'Highest Rated' },
          { value: 'name', label: 'Name A-Z' }
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => setSortBy(option.value)}
            className={`p-3 rounded-lg text-sm ${
              sortBy === option.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>

    {/* Action Buttons */}
    <div className="flex space-x-3 pt-6 border-t">
      <button
        onClick={clearFilters}
        className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
      >
        Clear All
      </button>
      <button
        onClick={() => setShowFilters(false)}
        className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        Apply Filters
      </button>
    </div>
  </div>
)

export default Products