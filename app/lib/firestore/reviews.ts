// Firestore Reviews Service
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from './collections';
import { Review } from './types';

// Convert Firestore timestamp to Date
const convertTimestamps = (data: Record<string, unknown>) => {
  const createdAt = data.createdAt as { toDate?: () => Date };
  const updatedAt = data.updatedAt as { toDate?: () => Date };
  if (createdAt?.toDate) data.createdAt = createdAt.toDate();
  if (updatedAt?.toDate) data.updatedAt = updatedAt.toDate();
  return data;
};

// Get product reviews
export const getProductReviews = async (productId: string): Promise<Review[]> => {
  try {
    const reviewsRef = collection(db, COLLECTIONS.REVIEWS);
    const q = query(
      reviewsRef,
      where('productId', '==', productId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamps(doc.data()),
    })) as Review[];
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
};

// Get user reviews
export const getUserReviews = async (userId: string): Promise<Review[]> => {
  try {
    const reviewsRef = collection(db, COLLECTIONS.REVIEWS);
    const q = query(
      reviewsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamps(doc.data()),
    })) as Review[];
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return [];
  }
};

// Add review
export const addReview = async (
  reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt' | 'helpful' | 'helpfulBy'>
): Promise<string | null> => {
  try {
    const reviewsRef = collection(db, COLLECTIONS.REVIEWS);
    const review = {
      ...reviewData,
      helpful: 0,
      helpfulBy: [],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const docRef = await addDoc(reviewsRef, review);
    return docRef.id;
  } catch (error) {
    console.error('Error adding review:', error);
    return null;
  }
};

// Update review
export const updateReview = async (
  reviewId: string,
  updates: Partial<Omit<Review, 'id' | 'productId' | 'userId' | 'createdAt'>>
): Promise<boolean> => {
  try {
    const reviewRef = doc(db, COLLECTIONS.REVIEWS, reviewId);
    await updateDoc(reviewRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error('Error updating review:', error);
    return false;
  }
};

// Delete review
export const deleteReview = async (reviewId: string): Promise<boolean> => {
  try {
    const reviewRef = doc(db, COLLECTIONS.REVIEWS, reviewId);
    await deleteDoc(reviewRef);
    return true;
  } catch (error) {
    console.error('Error deleting review:', error);
    return false;
  }
};

// Mark review as helpful
export const markReviewHelpful = async (
  reviewId: string,
  userId: string
): Promise<boolean> => {
  try {
    const reviewRef = doc(db, COLLECTIONS.REVIEWS, reviewId);
    const reviewSnapshot = await getDocs(query(collection(db, COLLECTIONS.REVIEWS), where('__name__', '==', reviewId)));
    
    if (reviewSnapshot.empty) return false;
    
    const reviewData = reviewSnapshot.docs[0].data();
    const helpfulBy = reviewData.helpfulBy || [];
    
    if (helpfulBy.includes(userId)) {
      // Remove if already marked
      const updatedHelpfulBy = helpfulBy.filter((id: string) => id !== userId);
      await updateDoc(reviewRef, {
        helpful: updatedHelpfulBy.length,
        helpfulBy: updatedHelpfulBy,
        updatedAt: Timestamp.now(),
      });
    } else {
      // Add to helpful
      helpfulBy.push(userId);
      await updateDoc(reviewRef, {
        helpful: helpfulBy.length,
        helpfulBy,
        updatedAt: Timestamp.now(),
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error marking review helpful:', error);
    return false;
  }
};

// Get average rating for product
export const getProductAverageRating = async (productId: string): Promise<{ average: number; count: number }> => {
  try {
    const reviews = await getProductReviews(productId);
    if (reviews.length === 0) return { average: 0, count: 0 };
    
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    const average = total / reviews.length;
    
    return { average, count: reviews.length };
  } catch (error) {
    console.error('Error calculating average rating:', error);
    return { average: 0, count: 0 };
  }
};
