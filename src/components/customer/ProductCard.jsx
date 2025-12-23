// src/components/customer/ProductCard.jsx
import { Link } from 'react-router-dom'
import { ShoppingCart, Star, Heart } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  
  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    })
  }
  
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow hover:shadow-xl transition-shadow overflow-hidden group">
        {/* Product Image */}
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.featured && (
              <span className="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                Featured
              </span>
            )}
            {product.stock === 0 && (
              <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium rounded">
                Out of Stock
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="px-2 py-1 bg-yellow-600 text-white text-xs font-medium rounded">
                Low Stock
              </span>
            )}
          </div>
          
          {/* Quick Actions */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 bg-white rounded-full shadow hover:bg-gray-100">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-4">
          <div className="mb-2">
            <div className="flex items-center gap-1 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="text-xs text-gray-600 ml-1">
                {product.rating} ({product.reviews})
              </span>
            </div>
            <h3 className="font-medium text-gray-900 line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
              {product.description}
            </p>
          </div>
          
          {/* Price and Actions */}
          <div className="flex items-center justify-between mt-4">
            <div>
              <p className="text-lg font-bold text-blue-600">
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  minimumFractionDigits: 0
                }).format(product.price)}
              </p>
              <p className="text-xs text-gray-500">Stock: {product.stock}</p>
            </div>
            
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`p-2 rounded-lg ${
                product.stock === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard