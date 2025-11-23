// Firestore Database Schema Types

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  subCategory?: string;
  image: string;
  images?: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  trending: boolean;
  newArrival: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  material?: string;
  care?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  phoneNumber?: string | null;
  photoURL?: string | null;
  addresses?: Address[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  addedAt: Date;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  total: number;
  itemCount: number;
  updatedAt: Date;
}

export interface WishlistItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  inStock: boolean;
  addedAt: Date;
}

export interface Wishlist {
  userId: string;
  items: WishlistItem[];
  updatedAt: Date;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  shippingAddress: Address;
  billingAddress?: Address;
  trackingNumber?: string;
  estimatedDelivery?: Date;
  createdAt: Date;
  updatedAt: Date;
  statusHistory: {
    status: string;
    timestamp: Date;
    note?: string;
  }[];
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  rating: number;
  title?: string;
  comment: string;
  verified: boolean;
  helpful: number;
  helpfulBy: string[];
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  subscribedAt: Date;
  active: boolean;
  preferences?: {
    newArrivals: boolean;
    sales: boolean;
    exclusive: boolean;
  };
}

export interface ProductFilter {
  categories?: string[];
  priceRange?: { min: number; max: number };
  sizes?: string[];
  colors?: string[];
  inStock?: boolean;
  featured?: boolean;
  trending?: boolean;
  sortBy?: 'price-low' | 'price-high' | 'newest' | 'popular' | 'rating';
}
