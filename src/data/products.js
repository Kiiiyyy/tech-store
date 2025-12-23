// src/data/products.js

// Sample products data (initial data jika localStorage kosong)
const sampleProducts = [
  {
    id: 1,
    name: "MacBook Pro M3",
    price: 25000000,
    category: "laptop",
    subcategory: "apple",
    brand: "Apple",
    stock: 15,
    description: "Apple MacBook Pro dengan chip M3. Layar Liquid Retina XDR 14 inci, 16GB RAM, SSD 512GB. Performa luar biasa untuk profesional.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.8,
    reviews: 124,
    tags: ["apple", "premium", "professional"],
    sku: "MBP-M3-001",
    createdAt: "2024-01-15",
    updatedAt: "2024-12-01"
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    price: 19500000,
    category: "smartphone",
    subcategory: "apple",
    brand: "Apple",
    stock: 25,
    description: "iPhone 15 Pro dengan chip A17 Pro, kamera triple 48MP, titanium body. Desain premium dengan performa maksimal.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.7,
    reviews: 89,
    tags: ["apple", "flagship", "camera"],
    sku: "IP15P-002",
    createdAt: "2024-02-10",
    updatedAt: "2024-12-01"
  },
  {
    id: 3,
    name: "Samsung Galaxy S24 Ultra",
    price: 18500000,
    category: "smartphone",
    subcategory: "android",
    brand: "Samsung",
    stock: 18,
    description: "Samsung Galaxy S24 Ultra dengan Snapdragon 8 Gen 3, kamera 200MP, S-Pen, AI features canggih.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.6,
    reviews: 67,
    tags: ["samsung", "android", "flagship"],
    sku: "SGS24U-003",
    createdAt: "2024-03-05",
    updatedAt: "2024-12-01"
  },
  {
    id: 4,
    name: "Dell XPS 13",
    price: 18500000,
    category: "laptop",
    subcategory: "windows",
    brand: "Dell",
    stock: 12,
    description: "Laptop ultraportable Dell XPS 13 dengan Intel Core i7 gen 13, 16GB RAM, SSD 1TB. Layar InfinityEdge yang memukau.",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.5,
    reviews: 42,
    tags: ["dell", "ultrabook", "windows"],
    sku: "DXPS13-004",
    createdAt: "2024-04-20",
    updatedAt: "2024-12-01"
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    price: 3500000,
    category: "accessories",
    subcategory: "audio",
    brand: "Apple",
    stock: 40,
    description: "AirPods Pro generasi 2 dengan ANC aktif, Transparency mode, dan charging case dengan speaker. Kualitas audio terbaik.",
    image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e8?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.4,
    reviews: 156,
    tags: ["apple", "wireless", "noise-cancelling"],
    sku: "APP2-005",
    createdAt: "2024-05-15",
    updatedAt: "2024-12-01"
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    price: 4500000,
    category: "accessories",
    subcategory: "audio",
    brand: "Sony",
    stock: 22,
    description: "Headphone noise cancelling premium dengan kualitas audio terbaik di kelasnya. Baterai 30 jam, fitur ANC canggih.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.8,
    reviews: 203,
    tags: ["sony", "headphone", "noise-cancelling"],
    sku: "SWX5-006",
    createdAt: "2024-06-10",
    updatedAt: "2024-12-01"
  },
  {
    id: 7,
    name: "iPad Pro M2 12.9\"",
    price: 18500000,
    category: "tablet",
    subcategory: "apple",
    brand: "Apple",
    stock: 8,
    description: "iPad Pro dengan chip M2, layar Liquid Retina 12.9 inci, support Apple Pencil 2. Tablet paling powerful.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.7,
    reviews: 78,
    tags: ["apple", "tablet", "pro"],
    sku: "IPPM2-007",
    createdAt: "2024-07-05",
    updatedAt: "2024-12-01"
  },
  {
    id: 8,
    name: "Samsung Galaxy Tab S9",
    price: 12500000,
    category: "tablet",
    subcategory: "android",
    brand: "Samsung",
    stock: 15,
    description: "Tablet Android premium dengan S Pen included, layar Dynamic AMOLED 2X 120Hz. Performa gaming yang smooth.",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.3,
    reviews: 34,
    tags: ["samsung", "tablet", "android"],
    sku: "SGTS9-008",
    createdAt: "2024-08-20",
    updatedAt: "2024-12-01"
  },
  {
    id: 9,
    name: "Logitech MX Master 3S",
    price: 1200000,
    category: "accessories",
    subcategory: "peripheral",
    brand: "Logitech",
    stock: 35,
    description: "Wireless mouse premium untuk produktivitas dengan scroll wheel magnetic, 8K DPI, dan multi-device connectivity.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.6,
    reviews: 89,
    tags: ["logitech", "mouse", "productivity"],
    sku: "LMX3S-009",
    createdAt: "2024-09-15",
    updatedAt: "2024-12-01"
  },
  {
    id: 10,
    name: "ASUS ROG Zephyrus G14",
    price: 22500000,
    category: "gaming",
    subcategory: "laptop",
    brand: "ASUS",
    stock: 6,
    description: "Gaming laptop dengan RTX 4060, AMD Ryzen 9, layar 14 inci 165Hz. Performa gaming maksimal dengan portabilitas.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.9,
    reviews: 56,
    tags: ["asus", "gaming", "rtx"],
    sku: "ARG14-010",
    createdAt: "2024-10-10",
    updatedAt: "2024-12-01"
  },
  {
    id: 11,
    name: "PlayStation 5",
    price: 8500000,
    category: "gaming",
    subcategory: "console",
    brand: "Sony",
    stock: 10,
    description: "Console gaming terbaru dari Sony dengan SSD ultra-fast, ray tracing, dan controller DualSense dengan haptic feedback.",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.8,
    reviews: 189,
    tags: ["sony", "console", "gaming"],
    sku: "PS5-011",
    createdAt: "2024-11-05",
    updatedAt: "2024-12-01"
  },
  {
    id: 12,
    name: "Nintendo Switch OLED",
    price: 5500000,
    category: "gaming",
    subcategory: "console",
    brand: "Nintendo",
    stock: 20,
    description: "Nintendo Switch dengan layar OLED 7 inci, storage 64GB. Gaming di mana saja dengan kualitas visual terbaik.",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.5,
    reviews: 94,
    tags: ["nintendo", "console", "portable"],
    sku: "NSO-012",
    createdAt: "2024-12-01",
    updatedAt: "2024-12-01"
  },
  {
    id: 13,
    name: "Samsung 34\" Curved Monitor",
    price: 7500000,
    category: "accessories",
    subcategory: "monitor",
    brand: "Samsung",
    stock: 14,
    description: "Monitor curved 34 inci dengan refresh rate 144Hz, resolusi WQHD. Perfect untuk gaming dan produktivitas.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.4,
    reviews: 67,
    tags: ["samsung", "monitor", "curved"],
    sku: "S34C-013",
    createdAt: "2024-12-02",
    updatedAt: "2024-12-02"
  },
  {
    id: 14,
    name: "Apple Watch Series 9",
    price: 8500000,
    category: "wearable",
    subcategory: "smartwatch",
    brand: "Apple",
    stock: 30,
    description: "Apple Watch terbaru dengan chip S9, layar Always-On Retina, fitur kesehatan lengkap, dan Double Tap gesture.",
    image: "https://images.unsplash.com/photo-1434493650001-5d43a6fea0a1?w=500&h=500&fit=crop",
    featured: true,
    rating: 4.7,
    reviews: 112,
    tags: ["apple", "smartwatch", "health"],
    sku: "AWS9-014",
    createdAt: "2024-12-03",
    updatedAt: "2024-12-03"
  },
  {
    id: 15,
    name: "GoPro Hero 12",
    price: 6500000,
    category: "camera",
    subcategory: "action-camera",
    brand: "GoPro",
    stock: 18,
    description: "Action camera dengan stabilisasi HyperSmooth 6.0, video 5.3K, dan baterai tahan lama. Perfect untuk adventure.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop",
    featured: false,
    rating: 4.6,
    reviews: 78,
    tags: ["gopro", "camera", "action"],
    sku: "GH12-015",
    createdAt: "2024-12-04",
    updatedAt: "2024-12-04"
  }
];

// Function untuk mendapatkan semua products dari localStorage
export const getProducts = () => {
  if (typeof window === 'undefined') return sampleProducts;
  
  const storedProducts = localStorage.getItem('techstore_products');
  if (!storedProducts) {
    // Initialize dengan sample data
    localStorage.setItem('techstore_products', JSON.stringify(sampleProducts));
    return sampleProducts;
  }
  
  return JSON.parse(storedProducts);
}

// Function untuk menambahkan product baru
export const addProduct = (productData) => {
  const allProducts = getProducts();
  
  // Generate new product ID
  const lastId = allProducts.length > 0 ? 
    Math.max(...allProducts.map(p => p.id)) : 0;
  const newId = lastId + 1;
  
  // Generate SKU
  const brandPrefix = productData.brand?.substring(0, 2).toUpperCase() || 'PR';
  const namePrefix = productData.name?.substring(0, 3).toUpperCase() || 'PRO';
  const newSKU = `${brandPrefix}${namePrefix}-${String(newId).padStart(3, '0')}`;
  
  const newProduct = {
    id: newId,
    ...productData,
    sku: newSKU,
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0],
    rating: productData.rating || 0,
    reviews: productData.reviews || 0,
    tags: productData.tags || [],
    featured: productData.featured || false,
    category: productData.category || 'accessories',
    subcategory: productData.subcategory || 'other',
    brand: productData.brand || 'Generic',
    stock: productData.stock || 0,
    price: productData.price || 0,
    description: productData.description || '',
    image: productData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  };
  
  const updatedProducts = [...allProducts, newProduct];
  localStorage.setItem('techstore_products', JSON.stringify(updatedProducts));
  
  return newProduct;
}

// Function untuk mengupdate product
export const updateProduct = (productId, updatedData) => {
  const allProducts = getProducts();
  const productIndex = allProducts.findIndex(p => p.id === productId);
  
  if (productIndex === -1) {
    console.error('Product not found:', productId);
    return null;
  }
  
  const updatedProducts = allProducts.map((product, index) => 
    index === productIndex
      ? { 
          ...product, 
          ...updatedData,
          updatedAt: new Date().toISOString().split('T')[0]
        } 
      : product
  );
  
  localStorage.setItem('techstore_products', JSON.stringify(updatedProducts));
  return updatedProducts[productIndex];
}

// Function untuk menghapus product
export const deleteProduct = (productId) => {
  const allProducts = getProducts();
  const updatedProducts = allProducts.filter(product => product.id !== productId);
  
  localStorage.setItem('techstore_products', JSON.stringify(updatedProducts));
  return true;
}

// Function untuk mendapatkan product by ID
export const getProductById = (productId) => {
  const allProducts = getProducts();
  return allProducts.find(product => product.id === productId);
}

// Function untuk mendapatkan unique categories dengan count
export const getCategories = () => {
  const allProducts = getProducts();
  const categoryCounts = {};
  
  allProducts.forEach(product => {
    categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
  });
  
  return [
    { id: 'all', name: 'All Products', count: allProducts.length },
    ...Object.entries(categoryCounts).map(([id, count]) => ({
      id,
      name: id.charAt(0).toUpperCase() + id.slice(1) + 's',
      count
    }))
  ];
}

// Function untuk mendapatkan unique brands
export const getBrands = () => {
  const allProducts = getProducts();
  const brands = [...new Set(allProducts.map(p => p.brand))];
  return brands.sort();
}

// Function untuk mendapatkan featured products
export const getFeaturedProducts = () => {
  const allProducts = getProducts();
  return allProducts.filter(product => product.featured);
}

// Function untuk mencari products
export const searchProducts = (searchTerm) => {
  const allProducts = getProducts();
  if (!searchTerm) return allProducts;
  
  const term = searchTerm.toLowerCase();
  return allProducts.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term) ||
    product.tags?.some(tag => tag.toLowerCase().includes(term)) ||
    product.sku.toLowerCase().includes(term)
  );
}

// Function untuk filter products
export const filterProducts = (filters = {}) => {
  let allProducts = getProducts();
  
  // Filter by category
  if (filters.category && filters.category !== 'all') {
    allProducts = allProducts.filter(p => p.category === filters.category);
  }
  
  // Filter by brand
  if (filters.brand && filters.brand !== 'all') {
    allProducts = allProducts.filter(p => p.brand === filters.brand);
  }
  
  // Filter by price range
  if (filters.minPrice !== undefined) {
    allProducts = allProducts.filter(p => p.price >= filters.minPrice);
  }
  if (filters.maxPrice !== undefined) {
    allProducts = allProducts.filter(p => p.price <= filters.maxPrice);
  }
  
  // Filter by stock status
  if (filters.stockStatus) {
    switch (filters.stockStatus) {
      case 'in_stock':
        allProducts = allProducts.filter(p => p.stock > 5);
        break;
      case 'low_stock':
        allProducts = allProducts.filter(p => p.stock > 0 && p.stock <= 5);
        break;
      case 'out_of_stock':
        allProducts = allProducts.filter(p => p.stock === 0);
        break;
    }
  }
  
  // Filter by featured
  if (filters.featured !== undefined) {
    allProducts = allProducts.filter(p => p.featured === filters.featured);
  }
  
  // Sort products
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price-low':
        allProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        allProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        allProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        allProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'stock-low':
        allProducts.sort((a, b) => a.stock - b.stock);
        break;
      case 'stock-high':
        allProducts.sort((a, b) => b.stock - a.stock);
        break;
      case 'newest':
        allProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        allProducts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      default:
        // Featured first
        allProducts.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
    }
  }
  
  return allProducts;
}

// Categories data (static untuk dropdown)
export const categoryOptions = [
  { id: 'laptop', name: 'Laptops' },
  { id: 'smartphone', name: 'Smartphones' },
  { id: 'tablet', name: 'Tablets' },
  { id: 'gaming', name: 'Gaming' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'wearable', name: 'Wearables' },
  { id: 'camera', name: 'Cameras' }
];

// Brand options (static untuk dropdown)
export const brandOptions = ['Apple', 'Samsung', 'Dell', 'Sony', 'Logitech', 'ASUS', 'Nintendo', 'GoPro', 'Generic'];

// Subcategories
export const subcategoryOptions = {
  laptop: ['apple', 'windows'],
  smartphone: ['apple', 'android'],
  tablet: ['apple', 'android'],
  gaming: ['laptop', 'console'],
  accessories: ['audio', 'peripheral', 'monitor'],
  wearable: ['smartwatch'],
  camera: ['action-camera']
};

// Export default untuk backward compatibility
export default {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getProductById,
  getCategories,
  getBrands,
  getFeaturedProducts,
  searchProducts,
  filterProducts,
  categoryOptions,
  brandOptions,
  subcategoryOptions
};