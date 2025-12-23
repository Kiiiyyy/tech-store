const Card = ({ 
    children, 
    className = '',
    padding = true,
    hover = false 
  }) => {
    return (
      <div className={`
        bg-white rounded-xl shadow-sm
        ${padding ? 'p-6' : ''}
        ${hover ? 'hover:shadow-md transition-shadow' : ''}
        ${className}
      `}>
        {children}
      </div>
    )
  }
  
  export const CardHeader = ({ children, className = '' }) => (
    <div className={`mb-4 ${className}`}>{children}</div>
  )
  
  export const CardContent = ({ children, className = '' }) => (
    <div className={className}>{children}</div>
  )
  
  export const CardFooter = ({ children, className = '' }) => (
    <div className={`mt-6 pt-6 border-t ${className}`}>{children}</div>
  )
  
  export default Card