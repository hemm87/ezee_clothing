// Firestore Cart Service
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from './collections';
import { Cart, CartItem } from './types';

// Get user cart
export const getUserCart = async (userId: string): Promise<Cart | null> => {
  try {
    const cartRef = doc(db, COLLECTIONS.CARTS, userId);
    const snapshot = await getDoc(cartRef);
    
    if (snapshot.exists()) {
      const data = snapshot.data();
      return {
        userId,
        items: data.items || [],
        total: data.total || 0,
        itemCount: data.itemCount || 0,
        updatedAt: data.updatedAt?.toDate() || new Date(),
      } as Cart;
    }
    
    // Create empty cart if doesn't exist
    const emptyCart: Cart = {
      userId,
      items: [],
      total: 0,
      itemCount: 0,
      updatedAt: new Date(),
    };
    
    await setDoc(cartRef, {
      ...emptyCart,
      updatedAt: Timestamp.now(),
    });
    
    return emptyCart;
  } catch (error) {
    console.error('Error fetching cart:', error);
    return null;
  }
};

// Add item to cart
export const addToCart = async (
  userId: string,
  item: Omit<CartItem, 'addedAt'>
): Promise<boolean> => {
  try {
    const cart = await getUserCart(userId);
    if (!cart) return false;

    const existingItemIndex = cart.items.findIndex(
      (i) => i.id === item.id && i.size === item.size && i.color === item.color
    );

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += item.quantity;
    } else {
      // Add new item
      cart.items.push({
        ...item,
        addedAt: new Date(),
      });
    }

    // Recalculate totals
    cart.total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    cart.itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    cart.updatedAt = new Date();

    const cartRef = doc(db, COLLECTIONS.CARTS, userId);
    await updateDoc(cartRef, {
      items: cart.items,
      total: cart.total,
      itemCount: cart.itemCount,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error adding to cart:', error);
    return false;
  }
};

// Update cart item quantity
export const updateCartItemQuantity = async (
  userId: string,
  itemId: string,
  quantity: number,
  size?: string,
  color?: string
): Promise<boolean> => {
  try {
    const cart = await getUserCart(userId);
    if (!cart) return false;

    const itemIndex = cart.items.findIndex(
      (i) => i.id === itemId && i.size === size && i.color === color
    );

    if (itemIndex === -1) return false;

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    cart.total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    cart.itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    cart.updatedAt = new Date();

    const cartRef = doc(db, COLLECTIONS.CARTS, userId);
    await updateDoc(cartRef, {
      items: cart.items,
      total: cart.total,
      itemCount: cart.itemCount,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error updating cart item:', error);
    return false;
  }
};

// Remove item from cart
export const removeFromCart = async (
  userId: string,
  itemId: string,
  size?: string,
  color?: string
): Promise<boolean> => {
  try {
    const cart = await getUserCart(userId);
    if (!cart) return false;

    cart.items = cart.items.filter(
      (i) => !(i.id === itemId && i.size === size && i.color === color)
    );

    cart.total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    cart.itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    cart.updatedAt = new Date();

    const cartRef = doc(db, COLLECTIONS.CARTS, userId);
    await updateDoc(cartRef, {
      items: cart.items,
      total: cart.total,
      itemCount: cart.itemCount,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error removing from cart:', error);
    return false;
  }
};

// Clear cart
export const clearCart = async (userId: string): Promise<boolean> => {
  try {
    const cartRef = doc(db, COLLECTIONS.CARTS, userId);
    await updateDoc(cartRef, {
      items: [],
      total: 0,
      itemCount: 0,
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error('Error clearing cart:', error);
    return false;
  }
};
