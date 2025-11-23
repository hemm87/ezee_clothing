'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  getUserWishlist,
  addToWishlist as addToWishlistFirestore,
  removeFromWishlist as removeFromWishlistFirestore,
} from '../lib/firestore';

export interface WishlistItem {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  wishlistCount: number;
  toggleWishlist: (item: WishlistItem) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const { user } = useAuth();

  // Load wishlist from Firestore or localStorage
  useEffect(() => {
    const loadWishlist = async () => {
      if (user) {
        // Logged in: Load from Firestore
        const firestoreWishlist = await getUserWishlist(user.uid);
        if (firestoreWishlist) {
          const wishlistItems: WishlistItem[] = firestoreWishlist.items.map((item) => ({
            id: item.productId,
            name: item.productName,
            price: `₹${item.price}`,
            image: item.productImage,
            category: '',
          }));
          setWishlist(wishlistItems);
        }
      } else {
        // Not logged in: Load from localStorage
        const savedWishlist = localStorage.getItem('ezee-wishlist');
        if (savedWishlist) {
          try {
            const parsedWishlist = JSON.parse(savedWishlist);
            setWishlist(parsedWishlist);
          } catch (error) {
            console.error('Failed to parse wishlist data:', error);
            localStorage.removeItem('ezee-wishlist');
          }
        }
      }
    };
    loadWishlist();
  }, [user]);

  // Save wishlist to localStorage if not logged in
  useEffect(() => {
    if (!user) {
      localStorage.setItem('ezee-wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  const addToWishlist = async (item: WishlistItem) => {
    if (user) {
      // Add to Firestore
      const success = await addToWishlistFirestore(user.uid, {
        id: item.id,
        productId: item.id,
        productName: item.name,
        productImage: item.image,
        price: parseFloat(item.price.replace(/[₹,]/g, '')),
        inStock: true,
      });
      
      if (success) {
        const firestoreWishlist = await getUserWishlist(user.uid);
        if (firestoreWishlist) {
          const wishlistItems: WishlistItem[] = firestoreWishlist.items.map((firestoreItem) => ({
            id: firestoreItem.productId,
            name: firestoreItem.productName,
            price: `₹${firestoreItem.price}`,
            image: firestoreItem.productImage,
            category: '',
          }));
          setWishlist(wishlistItems);
        }
      }
    } else {
      // Add to localStorage
      setWishlist((prev) => {
        const exists = prev.find((i) => i.id === item.id);
        if (exists) return prev;
        return [...prev, item];
      });
    }
  };

  const removeFromWishlist = async (id: string) => {
    if (user) {
      // Remove from Firestore
      const success = await removeFromWishlistFirestore(user.uid, id);
      if (success) {
        const firestoreWishlist = await getUserWishlist(user.uid);
        if (firestoreWishlist) {
          const wishlistItems: WishlistItem[] = firestoreWishlist.items.map((item) => ({
            id: item.productId,
            name: item.productName,
            price: `₹${item.price}`,
            image: item.productImage,
            category: '',
          }));
          setWishlist(wishlistItems);
        }
      }
    } else {
      // Remove from localStorage
      setWishlist((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const isInWishlist = (id: string) => {
    return wishlist.some((item) => item.id === id);
  };

  const toggleWishlist = (item: WishlistItem) => {
    if (isInWishlist(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
