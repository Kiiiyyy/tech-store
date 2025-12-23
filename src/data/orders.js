// src/data/orders.js
export const initialOrders = [
  {
    id: 'ORD-001',
    customer: 'John Doe',
    email: 'john@example.com',
    phone: '081234567890',
    address: 'Jl. Sudirman No. 123, Jakarta',
    date: '2024-12-01',
    amount: 5000000,
    status: 'completed',
    paymentMethod: 'transfer',
    items: [
      { productId: '1', name: 'MacBook Pro M3', price: 25000000, quantity: 1, total: 25000000 }
    ]
  },
  {
    id: 'ORD-002',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    phone: '081298765432',
    address: 'Jl. Thamrin No. 456, Jakarta',
    date: '2024-12-02',
    amount: 3250000,
    status: 'pending',
    paymentMethod: 'cod',
    items: [
      { productId: '3', name: 'AirPods Pro', price: 3250000, quantity: 1, total: 3250000 }
    ]
  },
  {
    id: 'ORD-003',
    customer: 'Robert Johnson',
    email: 'robert@example.com',
    phone: '081212345678',
    address: 'Jl. Gatot Subroto No. 789, Jakarta',
    date: '2024-12-02',
    amount: 18500000,
    status: 'completed',
    paymentMethod: 'transfer',
    items: [
      { productId: '2', name: 'iPhone 15 Pro', price: 18500000, quantity: 1, total: 18500000 }
    ]
  },
  {
    id: 'ORD-004',
    customer: 'Emily Davis',
    email: 'emily@example.com',
    phone: '081276543210',
    address: 'Jl. MH Thamrin No. 321, Jakarta',
    date: '2024-12-03',
    amount: 7500000,
    status: 'completed',
    paymentMethod: 'transfer',
    items: [
      { productId: '4', name: 'iPad Air', price: 7500000, quantity: 1, total: 7500000 }
    ]
  },
  {
    id: 'ORD-005',
    customer: 'Michael Wilson',
    email: 'michael@example.com',
    phone: '081209876543',
    address: 'Jl. S Parman No. 654, Jakarta',
    date: '2024-12-04',
    amount: 4500000,
    status: 'canceled',
    paymentMethod: 'cod',
    items: [
      { productId: '5', name: 'Samsung Galaxy Tab S9', price: 4500000, quantity: 1, total: 4500000 }
    ]
  },
  {
    id: 'ORD-006',
    customer: 'Sarah Brown',
    email: 'sarah@example.com',
    phone: '081234509876',
    address: 'Jl. Rasuna Said No. 987, Jakarta',
    date: '2024-12-04',
    amount: 12500000,
    status: 'pending',
    paymentMethod: 'transfer',
    items: [
      { productId: '6', name: 'Dell XPS 13', price: 12500000, quantity: 1, total: 12500000 }
    ]
  },
  {
    id: 'ORD-007',
    customer: 'David Lee',
    email: 'david@example.com',
    phone: '081287654321',
    address: 'Jl. HR Rasuna Said No. 147, Jakarta',
    date: '2024-12-05',
    amount: 3500000,
    status: 'completed',
    paymentMethod: 'transfer',
    items: [
      { productId: '7', name: 'Apple Watch Series 9', price: 3500000, quantity: 1, total: 3500000 }
    ]
  },
  {
    id: 'ORD-008',
    customer: 'Lisa Chen',
    email: 'lisa@example.com',
    phone: '081265432109',
    address: 'Jl. Jenderal Sudirman No. 258, Jakarta',
    date: '2024-12-05',
    amount: 9500000,
    status: 'completed',
    paymentMethod: 'cod',
    items: [
      { productId: '8', name: 'Sony WH-1000XM5', price: 4750000, quantity: 2, total: 9500000 }
    ]
  }
]

// Function untuk mendapatkan semua orders dari localStorage
export const getOrders = () => {
  if (typeof window === 'undefined') return initialOrders;
  
  const storedOrders = localStorage.getItem('techstore_orders');
  if (!storedOrders) {
    // Initialize with sample data
    localStorage.setItem('techstore_orders', JSON.stringify(initialOrders));
    return initialOrders;
  }
  
  return JSON.parse(storedOrders);
}

// Function untuk menambahkan order baru
export const addOrder = (orderData) => {
  const orders = getOrders();
  
  // Generate new order ID
  const lastId = orders.length > 0 ? 
    parseInt(orders[orders.length - 1].id.split('-')[1]) : 0;
  const newId = `ORD-${String(lastId + 1).padStart(3, '0')}`;
  
  const newOrder = {
    id: newId,
    customer: orderData.customer,
    email: orderData.email,
    phone: orderData.phone,
    address: orderData.address,
    date: new Date().toISOString().split('T')[0],
    amount: orderData.amount,
    status: 'pending',
    paymentMethod: orderData.paymentMethod,
    userId: orderData.userId,
    items: orderData.items,
    createdAt: new Date().toISOString()
  };
  
  const updatedOrders = [...orders, newOrder];
  localStorage.setItem('techstore_orders', JSON.stringify(updatedOrders));
  
  // Simpan juga ke user orders
  if (orderData.userId) {
    const userOrders = JSON.parse(localStorage.getItem(`user_${orderData.userId}_orders`) || '[]');
    userOrders.push({
      orderId: newId,
      date: newOrder.date,
      amount: newOrder.amount,
      status: newOrder.status,
      items: newOrder.items,
      paymentMethod: newOrder.paymentMethod,
      address: newOrder.address
    });
    localStorage.setItem(`user_${orderData.userId}_orders`, JSON.stringify(userOrders));
  }
  
  return newOrder;
}

// Function untuk mengupdate status order
export const updateOrderStatus = (orderId, status) => {
  const orders = getOrders();
  const updatedOrders = orders.map(order => 
    order.id === orderId ? { ...order, status } : order
  );
  
  localStorage.setItem('techstore_orders', JSON.stringify(updatedOrders));
  return updatedOrders;
}

// Function untuk menghapus order
export const deleteOrder = (orderId) => {
  const orders = getOrders();
  const updatedOrders = orders.filter(order => order.id !== orderId);
  
  localStorage.setItem('techstore_orders', JSON.stringify(updatedOrders));
  return updatedOrders;
}

// Function untuk mendapatkan orders berdasarkan user ID
export const getUserOrders = (userId) => {
  const userOrders = JSON.parse(localStorage.getItem(`user_${userId}_orders`) || '[]');
  return userOrders;
}