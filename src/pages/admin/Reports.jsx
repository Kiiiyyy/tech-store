// src/pages/admin/Reports.jsx
import { useState, useEffect } from 'react'
import { 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  FileText,
  BarChart3,
  Filter,
  RefreshCw,
  ChevronDown,
  Printer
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
  AreaChart,
  Area
} from 'recharts'
import { getOrders } from '../../data/orders'
import { getProducts } from '../../data/products'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import toast from 'react-hot-toast'

const Reports = () => {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [reportType, setReportType] = useState('daily')
  const [dateRange, setDateRange] = useState('7days')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [showDatePicker, setShowDatePicker] = useState(false)
  
  useEffect(() => {
    loadData()
    
    // Set default date range
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - 7)
    
    setStartDate(start.toISOString().split('T')[0])
    setEndDate(end.toISOString().split('T')[0])
  }, [])
  
  const loadData = () => {
    const storedOrders = getOrders()
    const storedProducts = getProducts()
    setOrders(storedOrders)
    setProducts(storedProducts)
    setLoading(false)
  }
  
  // Generate report data based on type and date range
  const generateReportData = () => {
    const filteredOrders = orders.filter(order => {
      const orderDate = new Date(order.date)
      const start = new Date(startDate)
      const end = new Date(endDate)
      end.setHours(23, 59, 59, 999)
      
      return orderDate >= start && orderDate <= end
    })
    
    if (reportType === 'daily') {
      return generateDailyReport(filteredOrders)
    } else if (reportType === 'monthly') {
      return generateMonthlyReport(filteredOrders)
    } else {
      return generateYearlyReport(filteredOrders)
    }
  }
  
  const generateDailyReport = (filteredOrders) => {
    const days = {}
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    // Initialize all days in range
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      days[dateStr] = {
        date: dateStr,
        revenue: 0,
        orders: 0,
        customers: new Set(),
        avgOrderValue: 0
      }
    }
    
    // Fill with actual data
    filteredOrders.forEach(order => {
      const day = days[order.date]
      if (day) {
        day.revenue += order.amount
        day.orders += 1
        day.customers.add(order.customer)
      }
    })
    
    // Calculate averages
    Object.values(days).forEach(day => {
      day.avgOrderValue = day.orders > 0 ? day.revenue / day.orders : 0
      day.customers = day.customers.size
    })
    
    return Object.values(days).map(day => ({
      ...day,
      date: new Date(day.date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short'
      })
    }))
  }
  
  const generateMonthlyReport = (filteredOrders) => {
    const months = {}
    
    filteredOrders.forEach(order => {
      const date = new Date(order.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      const monthName = date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
      
      if (!months[monthKey]) {
        months[monthKey] = {
          month: monthKey,
          name: monthName,
          revenue: 0,
          orders: 0,
          customers: new Set(),
          products: new Set()
        }
      }
      
      months[monthKey].revenue += order.amount
      months[monthKey].orders += 1
      months[monthKey].customers.add(order.customer)
      order.items?.forEach(item => months[monthKey].products.add(item.name))
    })
    
    return Object.values(months).map(month => ({
      ...month,
      customers: month.customers.size,
      products: month.products.size,
      avgOrderValue: month.orders > 0 ? month.revenue / month.orders : 0
    }))
  }
  
  const generateYearlyReport = (filteredOrders) => {
    const years = {}
    
    filteredOrders.forEach(order => {
      const year = new Date(order.date).getFullYear()
      
      if (!years[year]) {
        years[year] = {
          year: year,
          revenue: 0,
          orders: 0,
          customers: new Set(),
          monthlyAvg: 0
        }
      }
      
      years[year].revenue += order.amount
      years[year].orders += 1
      years[year].customers.add(order.customer)
    })
    
    // Calculate monthly average
    Object.keys(years).forEach(year => {
      const monthsWithData = new Set(
        filteredOrders
          .filter(order => new Date(order.date).getFullYear() == year)
          .map(order => new Date(order.date).getMonth())
      ).size
      
      years[year].monthlyAvg = monthsWithData > 0 ? years[year].revenue / monthsWithData : 0
      years[year].customers = years[year].customers.size
    })
    
    return Object.values(years)
  }
  
  const reportData = generateReportData()
  
  // Calculate summary statistics
  const summary = {
    totalRevenue: reportData.reduce((sum, item) => sum + item.revenue, 0),
    totalOrders: reportData.reduce((sum, item) => sum + item.orders, 0),
    avgOrderValue: reportData.length > 0 
      ? reportData.reduce((sum, item) => sum + item.revenue, 0) / 
        reportData.reduce((sum, item) => sum + item.orders, 0)
      : 0,
    growth: reportData.length > 1 
      ? ((reportData[reportData.length - 1].revenue - reportData[0].revenue) / reportData[0].revenue * 100).toFixed(1)
      : 0
  }
  
  const handleExportPDF = () => {
    const doc = new jsPDF()
    
    // Title
    doc.setFontSize(20)
    doc.text('Sales Report - TechStore', 20, 20)
    
    // Report Info
    doc.setFontSize(12)
    doc.text(`Report Type: ${reportType.charAt(0).toUpperCase() + reportType.slice(1)}`, 20, 35)
    doc.text(`Date Range: ${startDate} to ${endDate}`, 20, 42)
    doc.text(`Generated: ${new Date().toLocaleDateString('id-ID')}`, 20, 49)
    
    // Summary Table
    autoTable(doc, {
      startY: 60,
      head: [['Metric', 'Value']],
      body: [
        ['Total Revenue', new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0
        }).format(summary.totalRevenue)],
        ['Total Orders', summary.totalOrders],
        ['Average Order Value', new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0
        }).format(summary.avgOrderValue)],
        ['Growth Rate', `${summary.growth}%`]
      ],
      theme: 'grid'
    })
    
    // Detailed Data Table
    let tableData = []
    if (reportType === 'daily') {
      tableData = reportData.map(item => [
        item.date,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.revenue),
        item.orders,
        item.customers,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.avgOrderValue)
      ])
      
      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Date', 'Revenue', 'Orders', 'Customers', 'Avg Order Value']],
        body: tableData,
        theme: 'grid'
      })
    } else if (reportType === 'monthly') {
      tableData = reportData.map(item => [
        item.name,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.revenue),
        item.orders,
        item.customers,
        item.products,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.avgOrderValue)
      ])
      
      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Month', 'Revenue', 'Orders', 'Customers', 'Products', 'Avg Order Value']],
        body: tableData,
        theme: 'grid'
      })
    } else {
      tableData = reportData.map(item => [
        item.year,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.revenue),
        item.orders,
        item.customers,
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.monthlyAvg)
      ])
      
      autoTable(doc, {
        startY: doc.lastAutoTable.finalY + 20,
        head: [['Year', 'Revenue', 'Orders', 'Customers', 'Monthly Average']],
        body: tableData,
        theme: 'grid'
      })
    }
    
    // Save the PDF
    doc.save(`techstore_report_${reportType}_${startDate}_to_${endDate}.pdf`)
    toast.success('Report exported as PDF')
  }
  
  const handleExportExcel = () => {
    // For demo, we'll create a CSV
    let csvContent = ''
    
    if (reportType === 'daily') {
      const headers = ['Date', 'Revenue', 'Orders', 'Customers', 'Avg Order Value']
      const rows = reportData.map(item => [
        item.date,
        item.revenue,
        item.orders,
        item.customers,
        item.avgOrderValue
      ])
      
      csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n')
    } else if (reportType === 'monthly') {
      const headers = ['Month', 'Revenue', 'Orders', 'Customers', 'Products', 'Avg Order Value']
      const rows = reportData.map(item => [
        item.name,
        item.revenue,
        item.orders,
        item.customers,
        item.products,
        item.avgOrderValue
      ])
      
      csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n')
    } else {
      const headers = ['Year', 'Revenue', 'Orders', 'Customers', 'Monthly Average']
      const rows = reportData.map(item => [
        item.year,
        item.revenue,
        item.orders,
        item.customers,
        item.monthlyAvg
      ])
      
      csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n')
    }
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `techstore_report_${reportType}.csv`
    a.click()
    
    toast.success('Report exported as CSV')
  }
  
  const handleQuickDateRange = (range) => {
    const end = new Date()
    const start = new Date()
    
    switch (range) {
      case '7days':
        start.setDate(start.getDate() - 7)
        break
      case '30days':
        start.setDate(start.getDate() - 30)
        break
      case '90days':
        start.setDate(start.getDate() - 90)
        break
      case 'year':
        start.setFullYear(start.getFullYear() - 1)
        break
    }
    
    setStartDate(start.toISOString().split('T')[0])
    setEndDate(end.toISOString().split('T')[0])
    setDateRange(range)
  }
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales Reports</h1>
          <p className="text-gray-600">
            Analyze and export your sales performance
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50"
          >
            <Download className="h-4 w-4" />
            <span className="hidden md:inline">Export Excel</span>
          </button>
          
          <button
            onClick={handleExportPDF}
            className="flex items-center space-x-2 bg-red-600 text-white rounded-lg px-4 py-2 hover:bg-red-700"
          >
            <FileText className="h-4 w-4" />
            <span>Export PDF</span>
          </button>
          
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-2 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50"
          >
            <Printer className="h-4 w-4" />
            <span className="hidden md:inline">Print</span>
          </button>
        </div>
      </div>
      
      {/* Report Controls */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Type
            </label>
            <div className="flex space-x-2">
              {['daily', 'monthly', 'yearly'].map(type => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium ${
                    reportType === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quick Date Range
            </label>
            <div className="flex space-x-2">
              {['7days', '30days', '90days', 'year'].map(range => (
                <button
                  key={range}
                  onClick={() => handleQuickDateRange(range)}
                  className={`py-2 px-3 rounded-lg text-sm ${
                    dateRange === range
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {range === '7days' ? '7D' :
                   range === '30days' ? '30D' :
                   range === '90days' ? '90D' : '1Y'}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Date Range
            </label>
            <div className="flex space-x-2">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
              />
              <span className="flex items-center">to</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold mt-2">
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: 'compact',
                  minimumFractionDigits: 0
                }).format(summary.totalRevenue)}
              </p>
              <div className={`flex items-center mt-1 ${summary.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {summary.growth > 0 ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                <span className="text-sm">
                  {summary.growth > 0 ? '+' : ''}{summary.growth}%
                </span>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold mt-2">{summary.totalOrders}</p>
              <div className="text-sm text-gray-500 mt-1">
                {reportData.length} {reportType} periods
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold mt-2">
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  notation: 'compact',
                  minimumFractionDigits: 0
                }).format(summary.avgOrderValue)}
              </p>
              <div className="text-sm text-gray-500 mt-1">
                Per order average
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Best Performing</p>
              <p className="text-lg font-bold mt-2 truncate">
                {reportData.length > 0
                  ? reportType === 'daily'
                    ? reportData.reduce((best, current) => 
                        current.revenue > best.revenue ? current : best
                      ).date
                    : reportType === 'monthly'
                    ? reportData.reduce((best, current) => 
                        current.revenue > best.revenue ? current : best
                      ).name
                    : `Year ${reportData.reduce((best, current) => 
                        current.revenue > best.revenue ? current : best
                      ).year}`
                  : 'N/A'}
              </p>
              <div className="text-sm text-green-600 mt-1">
                Highest revenue
              </div>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-6">
            Revenue Trend
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey={reportType === 'daily' ? 'date' : reportType === 'monthly' ? 'name' : 'year'}
                  tick={{ fill: '#6b7280' }}
                />
                <YAxis 
                  tickFormatter={(value) => 
                    new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      notation: 'compact',
                      minimumFractionDigits: 0
                    }).format(value)
                  }
                  tick={{ fill: '#6b7280' }}
                />
                <Tooltip 
                  formatter={(value) => [
                    new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0
                    }).format(value),
                    'Revenue'
                  ]}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fill="#3b82f6"
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Orders Chart */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-6">
            Orders & Customers
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis 
                  dataKey={reportType === 'daily' ? 'date' : reportType === 'monthly' ? 'name' : 'year'}
                  tick={{ fill: '#6b7280' }}
                />
                <YAxis tick={{ fill: '#6b7280' }} />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="orders" 
                  name="Orders" 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="customers" 
                  name="Customers" 
                  fill="#8b5cf6" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Detailed Report Table */}
      <div className="bg-white rounded-xl shadow">
        <div className="p-6 border-b">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Detailed Report</h2>
            <div className="text-sm text-gray-600">
              Showing {reportData.length} {reportType} periods
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {reportType === 'daily' ? 'Date' : 
                   reportType === 'monthly' ? 'Month' : 'Year'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customers
                </th>
                {reportType === 'monthly' && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Products Sold
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Order Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {reportType === 'daily' ? item.date :
                       reportType === 'monthly' ? item.name :
                       `Year ${item.year}`}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: 'IDR',
                        minimumFractionDigits: 0
                      }).format(item.revenue)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{item.orders}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{item.customers}</div>
                  </td>
                  {reportType === 'monthly' && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium">{item.products}</div>
                    </td>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: 'IDR',
                        minimumFractionDigits: 0
                      }).format(item.avgOrderValue || 0)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Insights Section */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">Revenue Trend</h3>
                <p className="text-sm text-gray-600">
                  {summary.growth > 0 
                    ? `Revenue increased by ${summary.growth}% during this period`
                    : `Revenue decreased by ${Math.abs(summary.growth)}% during this period`
                  }
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium">Customer Behavior</h3>
                <p className="text-sm text-gray-600">
                  Average order value is {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0
                  }).format(summary.avgOrderValue)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium">Best Period</h3>
                <p className="text-sm text-gray-600">
                  {reportData.length > 0 
                    ? `Highest revenue was achieved in ${reportType === 'daily' ? reportData.reduce((a, b) => a.revenue > b.revenue ? a : b).date : 
                       reportType === 'monthly' ? reportData.reduce((a, b) => a.revenue > b.revenue ? a : b).name : 
                       `Year ${reportData.reduce((a, b) => a.revenue > b.revenue ? a : b).year}`}`
                    : 'Not enough data'
                  }
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Package className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-medium">Recommendations</h3>
                <p className="text-sm text-gray-600">
                  {summary.growth > 0 
                    ? 'Continue current marketing strategies'
                    : 'Consider promotions to boost sales'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports