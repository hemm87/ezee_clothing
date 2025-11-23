# Firebase Firestore Integration - Complete Documentation

## 🎯 Overview

Your e-commerce app now has full Firebase Firestore integration for persistent data storage across all major features including products, cart, wishlist, orders, reviews, and newsletter subscriptions.

## 📊 Database Schema

### Collections Structure

```
firestore/
├── users/           # User profiles and account data
├── products/        # Product catalog
├── carts/           # Shopping carts (per user)
├── wishlists/       # Wishlist items (per user)
├── orders/          # Order history and tracking
├── reviews/         # Product reviews and ratings
└── newsletter/      # Newsletter subscriptions
```

## 🏗️ Architecture

### Service Layer (`app/lib/firestore/`)

- **types.ts** - TypeScript interfaces for all data models
- **collections.ts** - Collection names and constants
- **products.ts** - Product CRUD operations
- **cart.ts** - Shopping cart management
- **wishlist.ts** - Wishlist operations
- **orders.ts** - Order creation and tracking
- **reviews.ts** - Review system
- **newsletter.ts** - Newsletter subscriptions
- **index.ts** - Central export file
- **sampleData.ts** - Sample product data
- **seedData.ts** - Database seeding utilities

### Context Integration

All contexts now support both **local storage** (guest users) and **Firestore** (authenticated users):

1. **CartContext** - Syncs cart between localStorage and Firestore
2. **WishlistContext** - Manages wishlist with Firestore backing
3. **AuthContext** - Already integrated with Firebase Auth

## 🚀 Getting Started

### Step 1: Configure Firebase

Make sure your `.env.local` file has proper Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 2: Seed Sample Data

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to the admin seed page:
   ```
   http://localhost:3000/admin/seed
   ```

3. Click "Seed Database" to populate your Firestore with 8 sample products

### Step 3: Set Firestore Security Rules

In your Firebase Console, set these security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Products - public read, admin write
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null; // Add admin check in production
    }
    
    // Carts - user-specific
    match /carts/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Wishlists - user-specific
    match /wishlists/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders - user-specific
    match /orders/{orderId} {
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null; // Add admin check for status updates
    }
    
    // Reviews - authenticated users
    match /reviews/{reviewId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Newsletter - public write, admin read
    match /newsletter/{subscriberId} {
      allow read: if request.auth != null; // Admin only
      allow create: if true;
      allow update: if true;
    }
  }
}
```

## 📚 API Reference

### Products

```typescript
// Get all products
const products = await getAllProducts();

// Get product by ID
const product = await getProductById('product-id');

// Get featured products
const featured = await getFeaturedProducts(8);

// Filter products
const filtered = await filterProducts({
  categories: ['T-Shirts', 'Jeans'],
  priceRange: { min: 500, max: 3000 },
  sizes: ['M', 'L'],
  sortBy: 'price-low'
});

// Search products
const results = await searchProducts('denim');

// Add product (admin)
const productId = await addProduct(productData);
```

### Cart

```typescript
// Get user cart
const cart = await getUserCart(userId);

// Add to cart
await addToCart(userId, {
  id: 'cart-item-id',
  productId: 'product-id',
  productName: 'Product Name',
  productImage: 'image-url',
  price: 1299,
  quantity: 1,
  size: 'M',
  color: 'Blue'
});

// Update quantity
await updateCartItemQuantity(userId, 'item-id', 2, 'M', 'Blue');

// Remove from cart
await removeFromCart(userId, 'item-id', 'M', 'Blue');

// Clear cart
await clearCart(userId);
```

### Wishlist

```typescript
// Get wishlist
const wishlist = await getUserWishlist(userId);

// Add to wishlist
await addToWishlist(userId, {
  id: 'product-id',
  productId: 'product-id',
  productName: 'Product Name',
  productImage: 'image-url',
  price: 1299,
  inStock: true
});

// Remove from wishlist
await removeFromWishlist(userId, 'product-id');

// Check if in wishlist
const inWishlist = await isInWishlist(userId, 'product-id');
```

### Orders

```typescript
// Create order
const orderId = await createOrder({
  userId: 'user-id',
  items: [...],
  subtotal: 5000,
  shipping: 100,
  tax: 500,
  total: 5600,
  status: 'pending',
  paymentMethod: 'card',
  paymentStatus: 'completed',
  shippingAddress: {...}
});

// Get user orders
const orders = await getUserOrders(userId);

// Update order status
await updateOrderStatus(orderId, 'shipped', 'Package dispatched');

// Update tracking
await updateOrderTracking(orderId, 'TRACK123', estimatedDate);
```

### Reviews

```typescript
// Get product reviews
const reviews = await getProductReviews('product-id');

// Add review
await addReview({
  productId: 'product-id',
  userId: 'user-id',
  userName: 'John Doe',
  rating: 5,
  comment: 'Great product!',
  verified: true
});

// Mark as helpful
await markReviewHelpful('review-id', 'user-id');

// Get average rating
const { average, count } = await getProductAverageRating('product-id');
```

### Newsletter

```typescript
// Subscribe
await subscribeToNewsletter('user@example.com', 'John Doe');

// Unsubscribe
await unsubscribeFromNewsletter('user@example.com');

// Update preferences
await updateNewsletterPreferences('user@example.com', {
  newArrivals: true,
  sales: false,
  exclusive: true
});
```

## 🔄 Data Flow

### Guest User Journey
1. User browses products (loaded from Firestore)
2. Adds items to cart (stored in localStorage)
3. Adds items to wishlist (stored in localStorage)
4. Signs up / Logs in
5. **Auto-sync**: localStorage data migrates to Firestore
6. All future operations use Firestore

### Authenticated User Journey
1. User logs in
2. Cart & wishlist load from Firestore
3. All operations persist to Firestore
4. Data available across devices
5. Order history maintained
6. Reviews linked to user account

## 🎨 Components Updated

### FeaturedProducts
- Now loads real products from Firestore
- Shows loading state while fetching
- Displays message if no products exist

### Newsletter
- Subscribes email to Firestore newsletter collection
- Prevents duplicate subscriptions
- Real-time validation and error handling

### CartContext
- Syncs between localStorage and Firestore
- Auto-migrates on login
- Real-time updates

### WishlistContext
- Firestore-backed when authenticated
- localStorage fallback for guests
- Seamless sync on authentication

## 🛠️ Development Tips

### Adding New Products Manually

```typescript
import { addProduct } from './lib/firestore';

await addProduct({
  name: 'New Product',
  description: 'Product description',
  price: 1999,
  originalPrice: 2499,
  discount: 20,
  category: 'T-Shirts',
  image: 'https://example.com/image.jpg',
  images: [],
  sizes: ['S', 'M', 'L'],
  colors: ['Black', 'White'],
  inStock: true,
  stockQuantity: 100,
  featured: true,
  trending: false,
  newArrival: true,
  rating: 0,
  reviewCount: 0,
  tags: ['casual', 'cotton'],
  material: '100% Cotton',
  care: ['Machine wash'],
  createdAt: new Date(),
  updatedAt: new Date()
});
```

### Debugging Firestore Operations

All Firestore functions include error logging. Check browser console for:
- Connection issues
- Permission errors
- Data validation problems

### Performance Optimization

- Products are cached after first load
- Cart/wishlist updates are debounced
- Images use lazy loading
- Queries use proper indexing

## 🔒 Security Considerations

1. **Never expose sensitive data** in client-side code
2. Use **Firestore Security Rules** to protect user data
3. Implement **admin role checks** for write operations
4. **Validate data** on both client and server
5. Use **environment variables** for Firebase config

## 📈 Next Steps

1. ✅ Database schema designed
2. ✅ Service layer created
3. ✅ Contexts integrated
4. ✅ Components updated
5. ✅ Sample data provided
6. ✅ Admin seed page created

### Future Enhancements

- [ ] Add admin dashboard for product management
- [ ] Implement real payment processing
- [ ] Add product inventory tracking
- [ ] Create order fulfillment workflow
- [ ] Build analytics and reporting
- [ ] Add image upload to Firebase Storage
- [ ] Implement search with Algolia/ElasticSearch
- [ ] Add email notifications for orders
- [ ] Create promotional campaign system

## 🆘 Troubleshooting

### Products not loading
- Check Firebase config in `.env.local`
- Verify Firestore rules allow read access
- Run seed script to add products
- Check browser console for errors

### Cart not syncing
- Ensure user is authenticated
- Check Firestore rules for cart collection
- Verify userId matches in both cart context and Firestore

### Images not displaying
- Confirm image URLs are accessible
- Add image domains to `next.config.ts`
- Check network tab for failed requests

## 📞 Support

For issues or questions:
1. Check Firebase Console for errors
2. Review browser console logs
3. Verify Firestore rules are properly set
4. Ensure all environment variables are configured

---

**Your app is now fully integrated with Firebase Firestore! 🎉**

Navigate to `/admin/seed` to populate your database and start exploring the features.
