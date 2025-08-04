export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: ProductCategory;
  description: string;
  inStock: boolean;
  featured?: boolean;
}

export type ProductCategory = 'devices' | 'e-juices' | 'pod-systems' | 'disposable-vapes';

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  paymentMethod: 'cod' | 'card';
  createdAt: Date;
}