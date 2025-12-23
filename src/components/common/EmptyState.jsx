import { Package } from 'lucide-react'

const EmptyState = ({ 
  icon: Icon = Package, 
  title = "No items found", 
  description = "Try adjusting your search or filter to find what you're looking for.",
  action = null 
}) => {
  return (
    <div className="text-center py-12">
      <Icon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{description}</p>
      {action && action}
    </div>
  )
}

export default EmptyState