import { Product } from '@/types/product';

export const products: Product[] = [
  // Devices
  {
    id: 'device-1',
    name: 'VOOPOO DRAG X Plus Kit',
    price: 8500,
    originalPrice: 9500,
        image: '/images/products/a.jpg',


    category: 'devices',
    description: 'The VOOPOO DRAG X Plus is a powerful pod mod kit with 100W max output and GENE.TT 2.0 chip.',
    inStock: true,
    featured: true
  },
  
  {
    id: 'device-2',
    name: 'GeekVape Aegis Legend 2 Kit',
    price: 12000,
    originalPrice: 13500,
    image: '/images/products/b.jpg',
    category: 'devices',
    description: 'Legendary durability meets cutting-edge technology in this waterproof, dustproof, and shockproof device.',
    inStock: true,
    featured: true
  },
  {
    id: 'device-3',
    name: 'SMOK RPM 4 Kit',
    price: 6500,
    image: '/images/products/c.jpg',
    category: 'devices',
    description: 'Compact and powerful pod mod with 60W output and 5ml pod capacity.',
    inStock: true
  },
  {
    id: 'device-4',
    name: 'Vaporesso XROS 3 Mini Kit',
    price: 4500,
    image: '/images/products/d.jpg',
    category: 'devices',
    description: 'Ultra-portable pod system with mesh coil technology for enhanced flavor.',
    inStock: true
  },
  {
    id: 'device-5',
    name: 'Lost Vape Centaurus B80 Kit',
    price: 11000,
    image: '/images/products/e.jpg',
    category: 'devices',
    description: 'Premium single battery mod with DNA60 chip and luxurious design.',
    inStock: false
  },
  {
    id: 'device-6',
    name: 'SMOK Nord 5 Kit',
    price: 7200,
    image: '/images/products/f.jpg',
    category: 'devices',
    description: 'Latest in the Nord series with improved airflow and battery life.',
    inStock: true
  },

  {
    id: 'device-7',
    name: 'Uwell Caliburn G3 Pro Pod',
    price: 8500,
    originalPrice: 9500,
        image: '/images/products/y.jpg',


    category: 'devices',
    description: 'The Uwell Caliburn G3 Pro Pod is a sleek and modern pod system designed for both beginners and experienced vapers. It features an OLED display, precise wattage control, and adjustable airflow for a smooth and personalized vaping experience. With fast Type-C charging, long battery life, and easy side-filling pods, it delivers great flavor and convenience in a compact design.',
    inStock: true,
    featured: true
  },

  // E-Juices
  {
    id: 'ejuice-1',
    name: 'Nasty Juice Grape Berry 60ml',
    price: 2800,
    image: '/images/products/g.jpg',
    category: 'e-juices',
    description: 'Delicious grape and berry fusion with smooth throat hit.',
    inStock: true,
    featured: true
  },
  {
    id: 'ejuice-2',
    name: 'Dinner Lady Lemon Tart 60ml',
    price: 3200,
    image: '/images/products/h.jpg',
    category: 'e-juices',
    description: 'Award-winning lemon tart flavor with authentic dessert taste.',
    inStock: true
  },
  {
    id: 'ejuice-3',
    name: 'BLVK Unicorn UniChew 60ml',
    price: 2900,
    image: '/images/products/i.jpg',
    category: 'e-juices',
    description: 'Sweet and chewy candy flavor that delivers nostalgic satisfaction.',
    inStock: true
  },
  {
    id: 'ejuice-4',
    name: 'Beard Vape No. 32 60ml',
    price: 3500,
    image: '/images/products/j.jpg',
    category: 'e-juices',
    description: 'Cinnamon funnel cake with vanilla ice cream and strawberries.',
    inStock: true
  },
  {
    id: 'ejuice-5',
    name: 'Jam Monster Strawberry 100ml',
    price: 4200,
    image: '/images/products/k.jpg',
    category: 'e-juices',
    description: 'Fresh strawberry jam on buttered toast - a breakfast delight.',
    inStock: true
  },
  {
    id: 'ejuice-6',
    name: 'Naked 100 Brain Freeze 60ml',
    price: 3800,
    originalPrice: 4200,
    image: '/images/products/l.jpg',
    category: 'e-juices',
    description: 'Cool menthol blend with fruity undertones for refreshing vaping experience.',
    inStock: true
  },

  // Pod Systems
  {
    id: 'pod-1',
    name: 'JUUL Device Kit',
    price: 5500,
    image: '/images/products/m.jpg',
    category: 'pod-systems',
    description: 'The original pod system with proprietary JUUL pods and sleek design.',
    inStock: true,
    featured: true
  },
  {
    id: 'pod-2',
    name: 'SMOK Novo 4 Kit',
    price: 4200,
    image: '/images/products/n.jpg',
    category: 'pod-systems',
    description: 'Compact pod system with 25W output and leak-proof design.',
    inStock: true
  },
  {
    id: 'pod-3',
    name: 'Caliburn G2 Kit',
    price: 3800,
    image: '/images/products/o.jpg',
    category: 'pod-systems',
    description: 'Refined pod system with dual firing modes and excellent flavor.',
    inStock: true
  },
  {
    id: 'pod-4',
    name: 'VOOPOO VINCI Air Kit',
    price: 4800,
    image: '/images/products/p.jpg',
    category: 'pod-systems',
    description: 'Lightweight pod mod with automatic draw and button activation.',
    inStock: true
  },
  {
    id: 'pod-5',
    name: 'GeekVape Wenax K1 Kit',
    price: 3200,
    image: '/images/products/q.jpg',
    category: 'pod-systems',
    description: 'Entry-level pod system perfect for beginners and stealth vaping.',
    inStock: true
  },
  {
    id: 'pod-6',
    name: 'SMOK Solus 2 Kit',
    price: 3500,
    image: '/images/products/r.jpg',
    category: 'pod-systems',
    description: 'Advanced pod system with smart features and long battery life.',
    inStock: true
  },

  // Disposable Vapes
  {
    id: 'disposable-1',
    name: 'Puff Bar Plus 800 Puffs',
    price: 1200,
    image: '/images/products/s.jpg',
    category: 'disposable-vapes',
    description: 'Pre-filled disposable with 800 puffs and various flavors available.',
    inStock: true,
    featured: true
  },
  {
    id: 'disposable-2',
    name: 'HQD Cuvie Plus 1200 Puffs',
    price: 1500,
    image: '/images/products/t.jpg',
    category: 'disposable-vapes',
    description: 'Premium disposable device with superior flavor and longer lasting battery.',
    inStock: true
  },
  {
    id: 'disposable-3',
    name: 'MASKKING High GT 2500 Puffs',
    price: 2200,
    image: '/images/products/u.png',
    category: 'disposable-vapes',
    description: 'High-capacity disposable with mesh coil for enhanced flavor delivery.',
    inStock: true
  },
  {
    id: 'disposable-4',
    name: 'Bang XXL 2000 Puffs',
    price: 1800,
    image: '/images/products/v.png',
    category: 'disposable-vapes',
    description: 'Sleek design with consistent vapor production and rich flavors.',
    inStock: true
  },
  {
    id: 'disposable-5',
    name: 'IGET Legend 4000 Puffs',
    price: 2800,
    image: '/images/products/w.jpg',
    category: 'disposable-vapes',
    description: 'Ultra-high capacity disposable with premium build quality.',
    inStock: false
  },
  {
    id: 'disposable-6',
    name: 'ELF Bar BC5000 5000 Puffs',
    price: 3200,
    originalPrice: 3500,
    image: '/images/products/x.jpg',
    category: 'disposable-vapes',
    description: 'Premium disposable vape with rechargeable battery and mesh coil technology.',
    inStock: true
  }
];

export const featuredProducts = products.filter(product => product.featured);

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};