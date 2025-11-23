import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { createOrUpdateUser } from './users';

/**
 * Setup initial admin user
 * Email: hemmhjnacts87@gmail.com
 * Password: passwd@8787
 */
export async function setupAdminUser(): Promise<{ success: boolean; message: string; userId?: string }> {
  const adminEmail = 'hemmhjnacts87@gmail.com';
  const adminPassword = 'passwd@8787';
  
  try {
    // Try to create the admin user
    const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
    const userId = userCredential.user.uid;
    
    // Set user as admin in Firestore
    await createOrUpdateUser(userId, {
      id: userId,
      email: adminEmail,
      name: 'Admin',
      role: 'admin',
      phoneNumber: null,
      photoURL: null,
      addresses: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    
    return {
      success: true,
      message: 'Admin user created successfully',
      userId,
    };
  } catch (error) {
    // If user already exists, that's okay
    const firebaseError = error as { code?: string; message?: string };
    if (firebaseError.code === 'auth/email-already-in-use') {
      return {
        success: true,
        message: 'Admin user already exists',
      };
    }
    
    console.error('Error setting up admin user:', error);
    return {
      success: false,
      message: firebaseError.message || 'Failed to setup admin user',
    };
  }
}
