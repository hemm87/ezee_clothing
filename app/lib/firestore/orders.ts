// Firestore Orders Service
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS, ORDER_STATUS } from './collections';
import { Order } from './types';

// Convert Firestore timestamp to Date
const convertTimestamps = (data: any) => {
  if (data.createdAt?.toDate) data.createdAt = data.createdAt.toDate();
  if (data.updatedAt?.toDate) data.updatedAt = data.updatedAt.toDate();
  if (data.estimatedDelivery?.toDate) data.estimatedDelivery = data.estimatedDelivery.toDate();
  if (data.statusHistory) {
    data.statusHistory = data.statusHistory.map((h: any) => ({
      ...h,
      timestamp: h.timestamp?.toDate() || new Date(),
    }));
  }
  return data;
};

// Generate order number
const generateOrderNumber = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `ORD-${timestamp}-${random}`;
};

// Create order
export const createOrder = async (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt' | 'statusHistory'>): Promise<string | null> => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const order = {
      ...orderData,
      orderNumber: generateOrderNumber(),
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      statusHistory: [
        {
          status: orderData.status,
          timestamp: Timestamp.now(),
          note: 'Order placed successfully',
        },
      ],
    };

    const docRef = await addDoc(ordersRef, order);
    return docRef.id;
  } catch (error) {
    console.error('Error creating order:', error);
    return null;
  }
};

// Get order by ID
export const getOrderById = async (orderId: string): Promise<Order | null> => {
  try {
    const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
    const snapshot = await getDoc(orderRef);
    
    if (snapshot.exists()) {
      return {
        id: snapshot.id,
        ...convertTimestamps(snapshot.data()),
      } as Order;
    }
    return null;
  } catch (error) {
    console.error('Error fetching order:', error);
    return null;
  }
};

// Get user orders
export const getUserOrders = async (userId: string): Promise<Order[]> => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(
      ordersRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamps(doc.data()),
    })) as Order[];
  } catch (error) {
    console.error('Error fetching user orders:', error);
    return [];
  }
};

// Update order status
export const updateOrderStatus = async (
  orderId: string,
  status: Order['status'],
  note?: string
): Promise<boolean> => {
  try {
    const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
    const orderSnapshot = await getDoc(orderRef);
    
    if (!orderSnapshot.exists()) return false;
    
    const order = orderSnapshot.data();
    const statusHistory = order.statusHistory || [];
    
    statusHistory.push({
      status,
      timestamp: Timestamp.now(),
      note: note || `Order status updated to ${status}`,
    });

    await updateDoc(orderRef, {
      status,
      statusHistory,
      updatedAt: Timestamp.now(),
    });

    return true;
  } catch (error) {
    console.error('Error updating order status:', error);
    return false;
  }
};

// Update order tracking
export const updateOrderTracking = async (
  orderId: string,
  trackingNumber: string,
  estimatedDelivery?: Date
): Promise<boolean> => {
  try {
    const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
    const updates: any = {
      trackingNumber,
      updatedAt: Timestamp.now(),
    };

    if (estimatedDelivery) {
      updates.estimatedDelivery = Timestamp.fromDate(estimatedDelivery);
    }

    await updateDoc(orderRef, updates);
    return true;
  } catch (error) {
    console.error('Error updating tracking:', error);
    return false;
  }
};

// Cancel order
export const cancelOrder = async (orderId: string, reason?: string): Promise<boolean> => {
  try {
    return await updateOrderStatus(orderId, ORDER_STATUS.CANCELLED, reason || 'Order cancelled by user');
  } catch (error) {
    console.error('Error cancelling order:', error);
    return false;
  }
};

// Get all orders (admin)
export const getAllOrders = async (limitCount: number = 50): Promise<Order[]> => {
  try {
    const ordersRef = collection(db, COLLECTIONS.ORDERS);
    const q = query(ordersRef, orderBy('createdAt', 'desc'));
    
    const snapshot = await getDocs(q);
    const orders = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamps(doc.data()),
    })) as Order[];
    
    return orders.slice(0, limitCount);
  } catch (error) {
    console.error('Error fetching all orders:', error);
    return [];
  }
};
