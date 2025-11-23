'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { 
  getUserCart, 
  addToCart as addToCartFirestore,
  updateCartItemQuantity,
  removeFromCart as removeFromCartFirestore,
  clearCart as clearCartFirestore 
} from '../lib/firestore';

export interface CartItem {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string, size?: string, color?: string) => void;
  updateQuantity: (id: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  syncCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);

  // Load cart from Firestore or localStorage
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        // Logged in: Load from Firestore
        const firestoreCart = await getUserCart(user.uid);
        if (firestoreCart) {
          const cartItems: CartItem[] = firestoreCart.items.map((item) => ({
            id: item.productId,
            name: item.productName,
            price: `₹${item.price}`,
            image: item.productImage,
            category: '',
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          }));
          setCart(cartItems);
        }
      } else {
        // Not logged in: Load from localStorage
        const savedCart = localStorage.getItem('ezee-cart');
        if (savedCart) {
          try {
            const parsedCart = JSON.parse(savedCart);
            setCart(parsedCart);
          } catch (error) {
            console.error('Failed to parse cart data:', error);
            localStorage.removeItem('ezee-cart');
          }
        }
      }
    };
    loadCart();
  }, [user]);

  // Save cart to localStorage if not logged in
  useEffect(() => {
    if (!user && !isSyncing) {
      localStorage.setItem('ezee-cart', JSON.stringify(cart));
    }
  }, [cart, user, isSyncing]);

  // Sync localStorage cart to Firestore when user logs in
  const syncCart = async () => {
    if (!user || isSyncing) return;
    
    setIsSyncing(true);
    const localCart = localStorage.getItem('ezee-cart');
    if (localCart) {
      try {
        const localItems: CartItem[] = JSON.parse(localCart);
        for (const item of localItems) {
          await addToCartFirestore(user.uid, {
            id: `${item.id}-${item.size || 'default'}-${item.color || 'default'}`,
            productId: item.id,
            productName: item.name,
            productImage: item.image,
            price: parseFloat(item.price.replace(/[₹,]/g, '')),
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          });
        }
        localStorage.removeItem('ezee-cart');
      } catch (error) {
        console.error('Error syncing cart:', error);
      }
    }
    setIsSyncing(false);
  };

  const addToCart = async (item: Omit<CartItem, 'quantity'>) => {
    if (user) {
      // Add to Firestore
      const success = await addToCartFirestore(user.uid, {
        id: `${item.id}-${item.size || 'default'}-${item.color || 'default'}`,
        productId: item.id,
        productName: item.name,
        productImage: item.image,
        price: parseFloat(item.price.replace(/[₹,]/g, '')),
        quantity: 1,
        size: item.size,
        color: item.color,
      });
      
      if (success) {
        // Reload cart from Firestore
        const firestoreCart = await getUserCart(user.uid);
        if (firestoreCart) {
          const cartItems: CartItem[] = firestoreCart.items.map((firestoreItem) => ({
            id: firestoreItem.productId,
            name: firestoreItem.productName,
            price: `₹${firestoreItem.price}`,
            image: firestoreItem.productImage,
            category: '',
            quantity: firestoreItem.quantity,
            size: firestoreItem.size,
            color: firestoreItem.color,
          }));
          setCart(cartItems);
        }
      }
    } else {
      // Add to localStorage
      setCart((prev) => {
        const existingItem = prev.find(
          (i) => i.id === item.id && i.size === item.size && i.color === item.color
        );

        if (existingItem) {
          return prev.map((i) =>
            i.id === item.id && i.size === item.size && i.color === item.color
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
        }

        return [...prev, { ...item, quantity: 1 }];
      });
    }
  };

  const removeFromCart = async (id: string, size?: string, color?: string) => {
    if (user) {
      // Remove from Firestore
      const success = await removeFromCartFirestore(user.uid, id, size, color);
      if (success) {
        const firestoreCart = await getUserCart(user.uid);
        if (firestoreCart) {
          const cartItems: CartItem[] = firestoreCart.items.map((item) => ({
            id: item.productId,
            name: item.productName,
            price: `₹${item.price}`,
            image: item.productImage,
            category: '',
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          }));
          setCart(cartItems);
        }
      }
    } else {
      // Remove from localStorage
      setCart((prev) => prev.filter((item) => {
        if (size !== undefined || color !== undefined) {
          return !(item.id === id && item.size === size && item.color === color);
        }
        return item.id !== id;
      }));
    }
  };

  const updateQuantity = async (id: string, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(id, size, color);
      return;
    }

    if (user) {
      // Update in Firestore
      const success = await updateCartItemQuantity(user.uid, id, quantity, size, color);
      if (success) {
        const firestoreCart = await getUserCart(user.uid);
        if (firestoreCart) {
          const cartItems: CartItem[] = firestoreCart.items.map((item) => ({
            id: item.productId,
            name: item.productName,
            price: `₹${item.price}`,
            image: item.productImage,
            category: '',
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          }));
          setCart(cartItems);
        }
      }
    } else {
      // Update in localStorage
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const clearCart = async () => {
    if (user) {
      await clearCartFirestore(user.uid);
    }
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartTotal = cart.reduce((sum, item) => {
    const priceNum = parseFloat(item.price.replace(/[₹,]/g, ''));
    return sum + priceNum * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        syncCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
