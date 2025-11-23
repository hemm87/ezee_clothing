import { db } from '../firebase';
import { collection, doc, getDoc, setDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';
import { COLLECTIONS } from './collections';
import type { User } from './types';

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<User | null> {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return null;
    }
    
    return userSnap.data() as User;
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
}

/**
 * Create or update user profile
 */
export async function createOrUpdateUser(userId: string, userData: Partial<User>): Promise<void> {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const now = new Date();
    
    const existingUser = await getDoc(userRef);
    
    if (existingUser.exists()) {
      await updateDoc(userRef, {
        ...userData,
        updatedAt: now,
      });
    } else {
      await setDoc(userRef, {
        id: userId,
        email: userData.email || '',
        name: userData.name || '',
        role: userData.role || 'user',
        photoURL: userData.photoURL || null,
        phoneNumber: userData.phoneNumber || null,
        addresses: userData.addresses || [],
        createdAt: now,
        updatedAt: now,
      });
    }
  } catch (error) {
    console.error('Error creating/updating user:', error);
    throw error;
  }
}

/**
 * Check if user is admin
 */
export async function isUserAdmin(userId: string): Promise<boolean> {
  try {
    const user = await getUserById(userId);
    return user?.role === 'admin';
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
}

/**
 * Set user role
 */
export async function setUserRole(userId: string, role: 'user' | 'admin'): Promise<void> {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    await updateDoc(userRef, {
      role,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error('Error setting user role:', error);
    throw error;
  }
}

/**
 * Get all users (admin only)
 */
export async function getAllUsers(): Promise<User[]> {
  try {
    const usersRef = collection(db, COLLECTIONS.USERS);
    const snapshot = await getDocs(usersRef);
    
    return snapshot.docs.map(doc => doc.data() as User);
  } catch (error) {
    console.error('Error getting all users:', error);
    throw error;
  }
}

/**
 * Get users by role
 */
export async function getUsersByRole(role: 'user' | 'admin'): Promise<User[]> {
  try {
    const usersRef = collection(db, COLLECTIONS.USERS);
    const q = query(usersRef, where('role', '==', role));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => doc.data() as User);
  } catch (error) {
    console.error('Error getting users by role:', error);
    throw error;
  }
}
