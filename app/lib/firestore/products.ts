// Firestore Product Service
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from './collections';
import { Product, ProductFilter } from './types';

// Convert Firestore timestamp to Date
const convertTimestamp = (data: Record<string, unknown>) => {
  const createdAt = data.createdAt as { toDate?: () => Date };
  const updatedAt = data.updatedAt as { toDate?: () => Date };
  if (createdAt?.toDate) data.createdAt = createdAt.toDate();
  if (updatedAt?.toDate) data.updatedAt = updatedAt.toDate();
  return data;
};

// Get all products
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    })) as Product[];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

// Get product by ID
export const getProductById = async (productId: string): Promise<Product | null> => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    const snapshot = await getDoc(productRef);
    if (snapshot.exists()) {
      return {
        id: snapshot.id,
        ...convertTimestamp(snapshot.data()),
      } as Product;
    }
    return null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};

// Get featured products
export const getFeaturedProducts = async (limitCount: number = 8): Promise<Product[]> => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const q = query(
      productsRef,
      where('featured', '==', true),
      where('inStock', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    })) as Product[];
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
};

// Filter products
export const filterProducts = async (filters: ProductFilter): Promise<Product[]> => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    let q = query(productsRef);

    // Apply filters
    if (filters.categories && filters.categories.length > 0) {
      q = query(q, where('category', 'in', filters.categories));
    }

    if (filters.inStock !== undefined) {
      q = query(q, where('inStock', '==', filters.inStock));
    }

    if (filters.featured) {
      q = query(q, where('featured', '==', true));
    }

    if (filters.trending) {
      q = query(q, where('trending', '==', true));
    }

    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-low':
          q = query(q, orderBy('price', 'asc'));
          break;
        case 'price-high':
          q = query(q, orderBy('price', 'desc'));
          break;
        case 'newest':
          q = query(q, orderBy('createdAt', 'desc'));
          break;
        case 'rating':
          q = query(q, orderBy('rating', 'desc'));
          break;
        case 'popular':
          q = query(q, orderBy('reviewCount', 'desc'));
          break;
      }
    }

    const snapshot = await getDocs(q);
    let products = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamp(doc.data()),
    })) as Product[];

    // Client-side filtering for complex conditions
    if (filters.priceRange) {
      products = products.filter(
        (p) => p.price >= filters.priceRange!.min && p.price <= filters.priceRange!.max
      );
    }

    if (filters.sizes && filters.sizes.length > 0) {
      products = products.filter((p) =>
        p.sizes.some((size) => filters.sizes!.includes(size))
      );
    }

    if (filters.colors && filters.colors.length > 0) {
      products = products.filter((p) =>
        p.colors.some((color) => filters.colors!.includes(color))
      );
    }

    return products;
  } catch (error) {
    console.error('Error filtering products:', error);
    return [];
  }
};

// Search products
export const searchProducts = async (searchTerm: string): Promise<Product[]> => {
  try {
    const products = await getAllProducts();
    const lowerSearch = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerSearch) ||
        p.description.toLowerCase().includes(lowerSearch) ||
        p.category.toLowerCase().includes(lowerSearch) ||
        p.tags.some((tag) => tag.toLowerCase().includes(lowerSearch))
    );
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};

// Add product (admin)
export const addProduct = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string | null> => {
  try {
    const productsRef = collection(db, COLLECTIONS.PRODUCTS);
    const docRef = await addDoc(productsRef, {
      ...product,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding product:', error);
    return null;
  }
};

// Update product (admin)
export const updateProduct = async (
  productId: string,
  updates: Partial<Product>
): Promise<boolean> => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    await updateDoc(productRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error('Error updating product:', error);
    return false;
  }
};

// Delete product (admin)
export const deleteProduct = async (productId: string): Promise<boolean> => {
  try {
    const productRef = doc(db, COLLECTIONS.PRODUCTS, productId);
    await deleteDoc(productRef);
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    return false;
  }
};
