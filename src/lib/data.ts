import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'],
    category: 'Electronics',
    stock: 15,
    discount: 10,
    features: ['Noise Cancellation', 'Wireless', 'Premium Sound'],
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Weight': '250g'
    }
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Advanced smartwatch with health monitoring and fitness tracking capabilities.',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop'],
    category: 'Electronics',
    stock: 8,
    features: ['Health Monitoring', 'GPS', 'Water Resistant'],
    specifications: {
      'Display': '1.4 inch OLED',
      'Battery': '7 days',
      'Water Rating': 'IP68'
    }
  },
  {
    id: '3',
    name: 'Laptop Stand',
    description: 'Ergonomic laptop stand for better posture and workspace organization.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'],
    category: 'Accessories',
    stock: 25,
    features: ['Adjustable Height', 'Aluminum Build', 'Portable'],
    specifications: {
      'Material': 'Aluminum',
      'Weight': '1.2kg',
      'Compatibility': 'Up to 17 inch laptops'
    }
  },
  {
    id: '4',
    name: 'Wireless Mouse',
    description: 'Precision wireless mouse with ergonomic design and long battery life.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'],
    category: 'Accessories',
    stock: 30,
    features: ['Wireless', 'Ergonomic', 'Long Battery'],
    specifications: {
      'DPI': '1600',
      'Battery': '12 months',
      'Connectivity': '2.4GHz Wireless'
    }
  },
  {
    id: '5',
    name: 'USB-C Hub',
    description: 'Multi-port USB-C hub with HDMI, USB 3.0, and charging capabilities.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'],
    category: 'Accessories',
    stock: 20,
    features: ['Multiple Ports', 'Fast Charging', 'Compact Design'],
    specifications: {
      'Ports': '7 ports',
      'HDMI': '4K@60Hz',
      'Power': '100W PD'
    }
  },
  {
    id: '6',
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with rich sound and waterproof design.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'],
    category: 'Electronics',
    stock: 12,
    features: ['Waterproof', 'Portable', 'Rich Sound'],
    specifications: {
      'Battery': '12 hours',
      'Range': '30 feet',
      'Water Rating': 'IPX7'
    }
  },
  {
    id: '7',
    name: 'Phone Case',
    description: 'Protective phone case with shock absorption and wireless charging support.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'],
    category: 'Accessories',
    stock: 50,
    features: ['Shock Absorption', 'Wireless Charging', 'Slim Design'],
    specifications: {
      'Material': 'TPU + PC',
      'Drop Protection': '10 feet',
      'Compatibility': 'iPhone 15 Pro'
    }
  },
  {
    id: '8',
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop'],
    category: 'Home',
    stock: 18,
    features: ['LED', 'Adjustable', 'Energy Efficient'],
    specifications: {
      'Power': '12W',
      'Color Temperature': '3000K-6500K',
      'Dimming': '10-100%'
    }
  }
];