// src/pages/admin/Dashboard.jsx
import { 
  useState, 
  useEffect,
  useCallback
} from 'react'
import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Clock,
  TrendingUp,
  Activity,
  Package,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  MoreVertical,
  Calendar,
  ChevronDown,
  Filter
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { getOrders, updateOrderStatus } from '../../data/orders'

const Dashboard = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [timeRange, setTimeRange] = useState('7days')
  const [showStatusFilter, setShowStatusFilter] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024)
  
  useEffect(() => {
    loadOrders()
    
    // Handle window resize
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  const loadOrders = () => {
    const storedOrders = getOrders()
    setOrders(storedOrders)
    setLoading(false)
    setIsRefreshing(false)
  }
  
  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      loadOrders()
    }, 500)
  }
  
  // Filter orders based on selected status
  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === statusFilter)
  
  // Calculate statistics
  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.amount, 0)
  const completedOrders = filteredOrders.filter(order => order.status === 'completed').length
  const pendingOrders = filteredOrders.filter(order => order.status === 'pending').length
  const canceledOrders = filteredOrders.filter(order => order.status === 'canceled').length
  const totalCustomers = new Set(filteredOrders.map(order => order.customer)).size
  
  // Calculate growth percentages
  const calculateGrowth = () => {
    const lastMonthOrders = orders.filter(order => {
      const orderDate = new Date(order.date)
      const oneMonthAgo = new Date()
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
      return orderDate >= oneMonthAgo
    }).length
    
    const currentMonthOrders = orders.filter(order => {
      const orderDate = new Date(order.date)
      const thisMonth = new Date()
      return orderDate.getMonth() === thisMonth.getMonth() && 
             orderDate.getFullYear() === thisMonth.getFullYear()
    }).length
    
    const growth = lastMonthOrders > 0 
      ? ((currentMonthOrders - lastMonthOrders) / lastMonthOrders * 100).toFixed(1)
      : 100
    
    return growth > 0 ? `+${growth}%` : `${growth}%`
  }
  
  // KPI Cards Data
  const kpiData = [
    {
      title: 'Total Revenue',
      value: new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        notation: totalRevenue >= 1000000 ? 'compact' : undefined,
        minimumFractionDigits: 0
      }).format(totalRevenue),
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      trend: 'up'
    },
    {
      title: 'Total Orders',
      value: filteredOrders.length,
      change: calculateGrowth(),
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      trend: filteredOrders.length > 0 ? 'up' : 'neutral'
    },
    {
      title: 'Total Customers',
      value: totalCustomers,
      change: '+5.7%',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      trend: 'up'
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      change: '-2.1%',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      trend: 'down'
    }
  ]
  
  // Helper untuk mendapatkan jumlah hari berdasarkan time range
  const getDaysCount = useCallback(() => {
    switch (timeRange) {
      case '7days': return 7
      case '14days': return 14
      case '30days': return 30
      default: return 7
    }
  }, [timeRange])
  
  // Helper untuk format tanggal di chart
  const formatChartDate = useCallback((date, daysCount) => {
    if (daysCount <= 7) {
      return date.toLocaleDateString('id-ID', { weekday: 'short' })
    } else if (daysCount <= 14) {
      return `${date.getDate()}/${date.getMonth() + 1}`
    } else {
      return `${date.getDate()}/${date.getMonth() + 1}`
    }
  }, [])
  
  // Sales Data for Chart based on time range
  const getChartData = useCallback(() => {
    const daysCount = getDaysCount()
    const data = []
    
    for (let i = daysCount - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      
      const dayOrders = filteredOrders.filter(order => {
        // Pastikan kita membandingkan tanggal yang sama
        const orderDate = new Date(order.date)
        return orderDate.toISOString().split('T')[0] === dateStr
      })
      
      const dayRevenue = dayOrders.reduce((sum, order) => sum + order.amount, 0)
      
      data.push({
        date: formatChartDate(date, daysCount),
        fullDate: dateStr,
        revenue: dayRevenue,
        orders: dayOrders.length
      })
    }
    return data
  }, [timeRange, filteredOrders, getDaysCount, formatChartDate])
  
  const chartData = getChartData()
  
  // Status distribution for pie chart
  const statusData = [
    { name: 'Completed', value: completedOrders, color: '#10b981' },
    { name: 'Pending', value: pendingOrders, color: '#f59e0b' },
    { name: 'Canceled', value: canceledOrders, color: '#ef4444' }
  ]
  
  // Recent Orders
  const recentOrders = [...filteredOrders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
  
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'canceled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return <CheckCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      case 'canceled': return <XCircle className="h-4 w-4" />
      default: return <AlertCircle className="h-4 w-4" />
    }
  }
  
  const handleStatusUpdate = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus)
    loadOrders()
  }
  
  const handleTimeRangeChange = (range) => {
    setTimeRange(range)
  }
  
  const handleStatusFilterChange = (status) => {
    setStatusFilter(status)
    setShowStatusFilter(false)
  }
  
  // Helper untuk menentukan apakah mobile
  const isMobile = windowWidth < 768
  const isTablet = windowWidth >= 768 && windowWidth < 1024
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }
  
  return (
    <div className="space-y-4 md:space-y-6 p-4 md:p-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-sm md:text-base text-gray-600">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>
        
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-2 bg-white rounded-lg border p-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select 
              value={timeRange}
              onChange={(e) => handleTimeRangeChange(e.target.value)}
              className="text-sm bg-transparent focus:outline-none"
            >
              <option value="7days">Last 7 days</option>
              <option value="14days">Last 14 days</option>
              <option value="30days">Last 30 days</option>
            </select>
          </div>
          
          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => setShowStatusFilter(!showStatusFilter)}
              className="flex items-center space-x-2 bg-white rounded-lg border p-2 hover:bg-gray-50"
            >
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm">Status: {statusFilter === 'all' ? 'All' : statusFilter}</span>
              <ChevronDown className="h-4 w-4" />
            </button>
            
            {showStatusFilter && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-10">
                <div className="p-2">
                  <button
                    onClick={() => handleStatusFilterChange('all')}
                    className={`w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-100 ${statusFilter === 'all' ? 'bg-blue-50 text-blue-600' : ''}`}
                  >
                    All Orders
                  </button>
                  <button
                    onClick={() => handleStatusFilterChange('pending')}
                    className={`w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-100 ${statusFilter === 'pending' ? 'bg-blue-50 text-blue-600' : ''}`}
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => handleStatusFilterChange('completed')}
                    className={`w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-100 ${statusFilter === 'completed' ? 'bg-blue-50 text-blue-600' : ''}`}
                  >
                    Completed
                  </button>
                  <button
                    onClick={() => handleStatusFilterChange('canceled')}
                    className={`w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-100 ${statusFilter === 'canceled' ? 'bg-blue-50 text-blue-600' : ''}`}
                  >
                    Canceled
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center space-x-2 bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="text-sm hidden md:inline">Refresh</span>
          </button>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {kpiData.map((kpi, index) => (
          <div 
            key={kpi.title} 
            className="bg-white rounded-xl shadow p-4 md:p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm text-gray-600 truncate">{kpi.title}</p>
                <p className="text-lg md:text-2xl font-bold mt-1 md:mt-2 truncate">{kpi.value}</p>
                <div className={`flex items-center mt-1 md:mt-2 ${kpi.color}`}>
                  <Activity className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                  <span className="text-xs md:text-sm truncate">{kpi.change} from last month</span>
                </div>
              </div>
              <div className={`${kpi.bgColor} p-2 md:p-3 rounded-lg flex-shrink-0 ml-2`}>
                <kpi.icon className={`h-5 w-5 md:h-6 md:w-6 ${kpi.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Revenue Chart - Full width on mobile, 2/3 on desktop */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:mb-6 gap-2">
            <h2 className="text-base md:text-lg font-semibold text-gray-900">
              Revenue & Orders ({getDaysCount()} Days)
            </h2>
            <div className="flex items-center space-x-2 md:space-x-4">
              <div className="flex items-center">
                <div className="h-2 w-2 md:h-3 md:w-3 bg-blue-500 rounded-full mr-1 md:mr-2"></div>
                <span className="text-xs md:text-sm">Revenue</span>
              </div>
              <div className="flex items-center">
                <div className="h-2 w-2 md:h-3 md:w-3 bg-green-500 rounded-full mr-1 md:mr-2"></div>
                <span className="text-xs md:text-sm">Orders</span>
              </div>
            </div>
          </div>
          
          <div className="h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#6b7280', fontSize: isMobile ? 10 : 12 }}
                  interval={isMobile ? Math.ceil(chartData.length / 7) : 0}
                />
                <YAxis 
                  tickFormatter={(value) => 
                    new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      notation: isMobile ? 'compact' : undefined,
                      minimumFractionDigits: 0
                    }).format(value)
                  }
                  tick={{ fill: '#6b7280', fontSize: isMobile ? 10 : 12 }}
                />
                <Tooltip 
                  formatter={(value, name) => {
                    if (name === 'revenue') {
                      return [
                        new Intl.NumberFormat('id-ID', {
                          style: 'currency',
                          currency: 'IDR',
                          minimumFractionDigits: 0
                        }).format(value),
                        'Revenue'
                      ]
                    }
                    return [value, name]
                  }}
                  labelFormatter={(label) => `Date: ${label}`}
                  contentStyle={{ fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue"
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ r: isMobile ? 2 : 4 }}
                  activeDot={{ r: isMobile ? 4 : 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  name="Orders"
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ r: isMobile ? 2 : 4 }}
                  activeDot={{ r: isMobile ? 4 : 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow p-4 md:p-6">
          <h2 className="text-base md:text-lg font-semibold mb-4 md:mb-6">
            Order Status
          </h2>
          
          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => isMobile ? entry.value : `${entry.name}: ${entry.value}`}
                  outerRadius={isMobile ? 60 : isTablet ? 70 : 80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [value, name]}
                  contentStyle={{ fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-1 md:gap-2 mt-4">
            {statusData.map((status) => (
              <div key={status.name} className="text-center p-1 md:p-2">
                <div 
                  className="h-2 w-2 md:h-3 md:w-3 rounded-full mx-auto mb-1"
                  style={{ backgroundColor: status.color }}
                ></div>
                <div className="text-xs md:text-sm font-medium truncate">
                  {isMobile ? status.name.substring(0, 3) : status.name}
                </div>
                <div className="text-lg md:text-2xl font-bold">{status.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl shadow">
        <div className="p-4 md:p-6 border-b">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <h2 className="text-base md:text-lg font-semibold">Recent Orders</h2>
            <div className="text-sm text-gray-600">
              Showing {Math.min(recentOrders.length, 5)} of {filteredOrders.length} orders
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                  Customer
                </th>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Status
                </th>
                <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    No orders found
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 truncate max-w-[80px] sm:max-w-[100px]">
                        {order.id}
                      </div>
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell">
                      <div className="font-medium truncate max-w-[100px] md:max-w-[120px]">{order.customer}</div>
                      {order.email && (
                        <div className="text-xs text-gray-500 truncate max-w-[100px] md:max-w-[120px]">{order.email}</div>
                      )}
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(order.date).toLocaleDateString('id-ID', {
                        year: isMobile ? '2-digit' : 'numeric',
                        month: isMobile ? 'numeric' : 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {new Intl.NumberFormat('id-ID', {
                          style: 'currency',
                          currency: 'IDR',
                          notation: isMobile ? 'compact' : undefined,
                          minimumFractionDigits: 0
                        }).format(order.amount)}
                      </div>
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap hidden md:table-cell">
                      <div className="flex items-center">
                        {getStatusIcon(order.status)}
                        <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex flex-wrap gap-1">
                        {isMobile ? (
                          <div className="relative">
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <MoreVertical className="h-4 w-4 text-gray-600" />
                            </button>
                            <div className="absolute right-0 mt-1 bg-white rounded-lg shadow-lg border z-10 hidden">
                              <div className="p-1">
                                {order.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => handleStatusUpdate(order.id, 'completed')}
                                      className="w-full text-left px-2 py-1 text-xs hover:bg-green-50"
                                    >
                                      Complete
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(order.id, 'canceled')}
                                      className="w-full text-left px-2 py-1 text-xs hover:bg-red-50"
                                    >
                                      Cancel
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            {order.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleStatusUpdate(order.id, 'completed')}
                                  className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded hover:bg-green-200"
                                >
                                  Complete
                                </button>
                                <button
                                  onClick={() => handleStatusUpdate(order.id, 'canceled')}
                                  className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded hover:bg-red-200"
                                >
                                  Cancel
                                </button>
                              </>
                            )}
                            {order.status === 'completed' && (
                              <button
                                onClick={() => handleStatusUpdate(order.id, 'pending')}
                                className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200"
                              >
                                Mark Pending
                              </button>
                            )}
                            {order.status === 'canceled' && (
                              <button
                                onClick={() => handleStatusUpdate(order.id, 'pending')}
                                className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded hover:bg-blue-200"
                              >
                                Restore
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Mobile Status Indicator */}
        <div className="md:hidden p-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Status:</span>
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center">
                  {getStatusIcon(order.status)}
                  <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={handleRefresh}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
      
      {/* Quick Stats Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-xs md:text-sm text-blue-700 font-medium">Avg. Order Value</div>
          <div className="text-lg md:text-xl font-bold text-blue-800">
            {orders.length > 0 
              ? new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: isMobile ? 'compact' : undefined,
                  minimumFractionDigits: 0
                }).format(totalRevenue / orders.length)
              : 'Rp 0'}
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-xs md:text-sm text-green-700 font-medium">Completion Rate</div>
          <div className="text-lg md:text-xl font-bold text-green-800">
            {orders.length > 0 
              ? `${((completedOrders / orders.length) * 100).toFixed(1)}%`
              : '0%'}
          </div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-xs md:text-sm text-purple-700 font-medium">New Customers</div>
          <div className="text-lg md:text-xl font-bold text-purple-800">
            +{Math.floor(totalCustomers * 0.1)}
          </div>
        </div>
        
        <div className="bg-orange-50 rounded-lg p-4">
          <div className="text-xs md:text-sm text-orange-700 font-medium">Avg. Processing Time</div>
          <div className="text-lg md:text-xl font-bold text-orange-800">
            1.5 days
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard