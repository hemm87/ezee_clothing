# Firebase Configuration Guide for EzeeClothing

## Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `ezee-clothing` (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **Get Started**
3. Enable sign-in methods:
   - **Email/Password**: Enable it
   - **Google**: Enable it and configure

### 3. Create Firestore Database

1. Go to **Build** → **Firestore Database**
2. Click **Create database**
3. Start in **production mode** (or test mode for development)
4. Choose location: `asia-south1` (Mumbai) for India
5. Click **Enable**

### 4. Set Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders collection - users can read/write their own orders
    match /orders/{orderId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
    
    // Products collection - read for all, write for admin only
    match /products/{productId} {
      allow read: if true;
      allow write: if false; // Only admins through Firebase Console
    }
  }
}
```

### 5. Get Firebase Config

1. In Firebase Console, click the **gear icon** → **Project settings**
2. Scroll down to "Your apps"
3. Click the **</>** (Web) icon
4. Register app with nickname: `EzeeClothing Web`
5. Copy the `firebaseConfig` object

### 6. Configure Environment Variables

1. Create `.env.local` file in your project root:

```bash
cp .env.local.example .env.local
```

2. Replace the values with your Firebase config:

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=ezee-clothing.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=ezee-clothing
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=ezee-clothing.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

### 7. Test Authentication

Run the development server:

```bash
npm run dev
```

Try:
- ✅ Register new account with email/password
- ✅ Login with existing account
- ✅ Login with Google
- ✅ View user profile in navbar
- ✅ Logout

### 8. Verify Firestore Data

1. Go to Firestore Database in Firebase Console
2. Check if `users` collection is created
3. Verify user documents are being stored with:
   - uid
   - email
   - displayName
   - phone (if provided)
   - createdAt

## Features Implemented

### ✅ User Authentication
- Email/Password registration
- Email/Password login
- Google OAuth login
- User profile display in navbar
- Logout functionality

### ✅ User Data Storage
- User profiles stored in Firestore
- Additional user metadata (phone, createdAt)
- Real-time auth state management

### ✅ Protected Routes (Ready for implementation)
- Auth context provides user state
- Can be used to protect checkout, orders, profile pages

## Next Steps

### Add Order Management
```typescript
// Save order to Firestore
await setDoc(doc(db, 'orders', orderId), {
  userId: user.uid,
  items: cartItems,
  total: cartTotal,
  address: shippingAddress,
  status: 'pending',
  createdAt: new Date().toISOString()
});
```

### Add Wishlist Feature
```typescript
// Save to user's wishlist
await updateDoc(doc(db, 'users', user.uid), {
  wishlist: arrayUnion(productId)
});
```

### Email Verification (Optional)
```typescript
import { sendEmailVerification } from 'firebase/auth';

await sendEmailVerification(user);
```

## Security Best Practices

1. ✅ Never commit `.env.local` to git
2. ✅ Use Firestore security rules
3. ✅ Validate data on client and server
4. ⏳ Set up password reset flow
5. ⏳ Enable email verification
6. ⏳ Add rate limiting for API calls

## Troubleshooting

### "Firebase: Error (auth/popup-blocked)"
- Allow popups in browser for Google login
- Use redirect instead: `signInWithRedirect(auth, provider)`

### "Missing or insufficient permissions"
- Check Firestore rules
- Ensure user is authenticated
- Verify userId matches in rules

### "Firebase: Error (auth/network-request-failed)"
- Check internet connection
- Verify Firebase config values
- Check if Firebase project is active

## Support

For issues:
1. Check Firebase Console → Usage dashboard
2. View Authentication logs
3. Check Firestore data structure
4. Review browser console errors
