import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-9xl font-bold text-blue-100">404</div>
        
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Page not found</h1>
        
        <p className="mt-2 text-gray-600">
          Sorry, we couldn't find the page you're looking for. The page might have been moved or doesn't exist.
        </p>

        <div className="mt-8 space-y-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <Home className="h-5 w-5 mr-2" />
            Go back home
          </Link>
          
          <p className="text-sm text-gray-500">or</p>
          
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
          >
            <Search className="h-5 w-5 mr-2" />
            Browse products
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound