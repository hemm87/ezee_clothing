// Firestore Newsletter Service
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from './collections';
import { NewsletterSubscriber } from './types';

// Convert Firestore timestamp to Date
const convertTimestamp = (data: Record<string, unknown>) => {
  const subscribedAt = data.subscribedAt as { toDate?: () => Date };
  if (subscribedAt?.toDate) data.subscribedAt = subscribedAt.toDate();
  return data;
};

// Subscribe to newsletter
export const subscribeToNewsletter = async (
  email: string,
  name?: string
): Promise<boolean> => {
  try {
    // Check if already subscribed
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const q = query(newsletterRef, where('email', '==', email));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      // Reactivate if exists but inactive
      const existingDoc = snapshot.docs[0];
      if (!existingDoc.data().active) {
        await updateDoc(doc(db, COLLECTIONS.NEWSLETTER, existingDoc.id), {
          active: true,
          subscribedAt: Timestamp.now(),
        });
      }
      return true;
    }
    
    // Add new subscriber
    const subscriber = {
      email,
      name: name || null,
      subscribedAt: Timestamp.now(),
      active: true,
      preferences: {
        newArrivals: true,
        sales: true,
        exclusive: true,
      },
    };
    
    await addDoc(newsletterRef, subscriber);
    return true;
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return false;
  }
};

// Unsubscribe from newsletter
export const unsubscribeFromNewsletter = async (email: string): Promise<boolean> => {
  try {
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const q = query(newsletterRef, where('email', '==', email));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) return false;
    
    const subscriberDoc = snapshot.docs[0];
    await updateDoc(doc(db, COLLECTIONS.NEWSLETTER, subscriberDoc.id), {
      active: false,
    });
    
    return true;
  } catch (error) {
    console.error('Error unsubscribing from newsletter:', error);
    return false;
  }
};

// Update newsletter preferences
export const updateNewsletterPreferences = async (
  email: string,
  preferences: {
    newArrivals?: boolean;
    sales?: boolean;
    exclusive?: boolean;
  }
): Promise<boolean> => {
  try {
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const q = query(newsletterRef, where('email', '==', email));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) return false;
    
    const subscriberDoc = snapshot.docs[0];
    const currentPrefs = subscriberDoc.data().preferences || {};
    
    await updateDoc(doc(db, COLLECTIONS.NEWSLETTER, subscriberDoc.id), {
      preferences: {
        ...currentPrefs,
        ...preferences,
      },
    });
    
    return true;
  } catch (error) {
    console.error('Error updating preferences:', error);
    return false;
  }
};

// Get all subscribers (admin)
export const getAllSubscribers = async (): Promise<NewsletterSubscriber[]> => {
  try {
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const snapshot = await getDocs(newsletterRef);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    })) as NewsletterSubscriber[];
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    return [];
  }
};

// Get active subscribers (admin)
export const getActiveSubscribers = async (): Promise<NewsletterSubscriber[]> => {
  try {
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const q = query(newsletterRef, where('active', '==', true));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    })) as NewsletterSubscriber[];
  } catch (error) {
    console.error('Error fetching active subscribers:', error);
    return [];
  }
};

// Check if email is subscribed
export const isSubscribed = async (email: string): Promise<boolean> => {
  try {
    const newsletterRef = collection(db, COLLECTIONS.NEWSLETTER);
    const q = query(
      newsletterRef,
      where('email', '==', email),
      where('active', '==', true)
    );
    const snapshot = await getDocs(q);
    
    return !snapshot.empty;
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
};
