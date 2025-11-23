// Firestore Wishlist Service
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from './collections';
import { Wishlist, WishlistItem } from './types';

// Get user wishlist
export const getUserWishlist = async (userId: string): Promise<Wishlist | null> => {
  try {
    const wishlistRef = doc(db, COLLECTIONS.WISHLISTS, userId);
    const snapshot = await getDoc(wishlistRef);
    
    if (snapshot.exists()) {
      const data = snapshot.data();
      return {
        userId,
        items: data.items || [],
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Wishlist;
    }
    
    // Create empty wishlist if doesn't exist
    const emptyWishlist: Wishlist = {
      userId,
      items: [],
      updatedAt: new Date(),
    };
    
    await setDoc(wishlistRef, {
      ...emptyWishlist,
      updatedAt: Timestamp.now(),
    });
    
    return emptyWishlist;
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    return null;
  }
};

// Add item to wishlist
export const addToWishlist = async (
  userId: string,
  item: Omit<WishlistItem, 'addedAt'>
): Promise<boolean> => {
  try {
    const wishlist = await getUserWishlist(userId);
    if (!wishlist) return false;

    // Check if item already exists
    const exists = wishlist.items.some((i) => i.id === item.id);
    if (exists) return true;

    wishlist.items.push({
      ...item,
      addedAt: new Date(),
    });
    wishlist.updatedAt = new Date();

    const wishlistRef = doc(db, COLLECTIONS.WISHLISTS, userId);
    await updateDoc(wishlistRef, {
      items: wishlist.items,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    return false;
  }
};

// Remove item from wishlist
export const removeFromWishlist = async (
  userId: string,
  itemId: string
): Promise<boolean> => {
  try {
    const wishlist = await getUserWishlist(userId);
    if (!wishlist) return false;

    wishlist.items = wishlist.items.filter((i) => i.id !== itemId);
    wishlist.updatedAt = new Date();

    const wishlistRef = doc(db, COLLECTIONS.WISHLISTS, userId);
    await updateDoc(wishlistRef, {
      items: wishlist.items,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    return false;
  }
};

// Clear wishlist
export const clearWishlist = async (userId: string): Promise<boolean> => {
  try {
    const wishlistRef = doc(db, COLLECTIONS.WISHLISTS, userId);
    await updateDoc(wishlistRef, {
      items: [],
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error('Error clearing wishlist:', error);
    return false;
  }
};

// Check if item is in wishlist
export const isInWishlist = async (userId: string, itemId: string): Promise<boolean> => {
  try {
    const wishlist = await getUserWishlist(userId);
    if (!wishlist) return false;
    return wishlist.items.some((i) => i.id === itemId);
  } catch (error) {
    console.error('Error checking wishlist:', error);
    return false;
  }
};
