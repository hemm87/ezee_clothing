# Admin Panel Documentation

## Admin Access Credentials

**Email:** hemmhjnacts87@gmail.com  
**Password:** passwd@8787

## How to Access Admin Panel

1. **Local Development:**
   - Start the development server: `npm run dev`
   - Navigate to: `http://localhost:3000`
   - Click on the user icon in the navbar to open the login modal
   - Enter the admin credentials above
   - After login, go to: `http://localhost:3000/admin`

2. **Production (Vercel):**
   - Visit: `https://ezeeclothing-qzg1yus4w-hemmhjnacts87-9225s-projects.vercel.app`
   - Click on the user icon in the navbar to open the login modal
   - Enter the admin credentials above
   - After login, go to: `/admin` route

## Admin Panel Features

### 1. Dashboard (`/admin`)
- Overview of key metrics:
  - Total Products
  - Total Orders
  - Total Users
  - Total Revenue
  - Pending Orders
- Quick action buttons for common tasks

### 2. Products Management (`/admin/products`)
- **View All Products:** Browse all products with search functionality
- **Add New Product:** `/admin/products/new`
  - Product name, description, price, compare-at price
  - Brand, category, gender
  - Multiple image URLs
  - Available sizes (XS, S, M, L, XL, XXL)
  - Multiple colors
  - Stock quantity
  - Material and care instructions
  - Featured/New Arrival/Best Seller flags
- **Edit Product:** Click edit icon on any product
- **Delete Product:** Click delete icon with confirmation

### 3. Orders Management (`/admin/orders`)
- View all customer orders
- Filter by status: All, Pending, Processing, Shipped, Delivered, Cancelled
- Update order status directly from the table
- View order details including:
  - Order ID
  - Customer information
  - Order date
  - Total amount
  - Number of items

### 4. Users Management (`/admin/users`)
- View all registered users
- See user details:
  - Name and profile picture
  - Email address
  - Role (User or Admin)
  - Join date
- Change user roles between User and Admin

### 5. Analytics (`/admin/analytics`)
- Key performance metrics:
  - Total Revenue
  - Total Orders
  - Total Customers
  - Average Order Value
- Top selling products

## First Time Setup

### Step 1: Deploy Firestore Rules
The security rules are defined in `firestore.rules`. Deploy them to Firebase:

```bash
firebase deploy --only firestore:rules
```

Or manually copy the rules from `firestore.rules` to Firebase Console:
1. Go to Firebase Console
2. Select your project
3. Navigate to Firestore Database > Rules
4. Copy and paste the content from `firestore.rules`
5. Click "Publish"

### Step 2: Create Admin User
The admin user will be automatically created when you first register with the specified credentials. However, you need to set the role to 'admin' in Firestore:

**Option A: Using Firebase Console**
1. Go to Firebase Console > Firestore Database
2. Find the `users` collection
3. Look for the user with email `hemmhjnacts87@gmail.com`
4. Edit the document and set the `role` field to `"admin"`

**Option B: Using the App (First Time Only)**
1. Register a new account with email `hemmhjnacts87@gmail.com` and password `passwd@8787`
2. Manually update the role in Firestore as described in Option A

### Step 3: Seed Initial Products
1. Login with admin credentials
2. Navigate to `/admin/products/new`
3. Add products manually using the form, OR
4. Use the sample data provided in `app/lib/firestore/sampleData.ts`

## Security Features

### Admin Protection
- Admin routes are protected by `AdminGuard` component
- Non-admin users are automatically redirected to home page
- Unauthenticated users are redirected to login

### Firestore Security Rules
- **Products:** Public read, admin-only write
- **Orders:** Users can read their own orders, admins can read/update all
- **Users:** Public read, users can update their own profile, admins can update any
- **Carts/Wishlists:** Users can only access their own data
- **Reviews:** Public read, authenticated users can create, owners/admins can edit/delete
- **Newsletter:** Admins can read all, anyone can subscribe

## Production Checklist

- [x] Admin authentication system
- [x] Role-based access control
- [x] Product management (CRUD)
- [x] Order management
- [x] User management
- [x] Analytics dashboard
- [x] Firestore security rules
- [x] Admin route protection
- [ ] Deploy Firestore security rules
- [ ] Create initial admin user
- [ ] Seed initial product data
- [ ] Test all admin features in production

## Important Notes

1. **Admin Credentials:** Keep these credentials secure. In production, consider using Firebase Authentication custom claims for better security.

2. **Firestore Rules:** The security rules MUST be deployed to Firebase for the app to work correctly in production.

3. **Image URLs:** When adding products, use publicly accessible image URLs (e.g., from Firebase Storage, Cloudinary, or other CDN).

4. **User Roles:** Only users with `role: 'admin'` in their Firestore user document can access admin panel.

5. **Production Ready:** The admin panel is fully functional and production-ready. Make sure to:
   - Deploy Firestore rules
   - Set up proper image hosting
   - Configure Firebase Authentication settings
   - Enable required sign-in methods in Firebase Console

## Troubleshooting

### "Access Denied" when trying to access admin panel
- Make sure you're logged in with the admin account
- Verify the user's role is set to 'admin' in Firestore
- Check browser console for any authentication errors

### Products not showing up
- Verify products exist in Firestore `products` collection
- Check browser console for Firestore permission errors
- Ensure Firestore rules are deployed

### Orders not updating
- Verify Firestore rules allow admin to update orders
- Check browser console for any errors
- Ensure you're logged in as admin

## Support

For any issues or questions, check:
1. Browser console for errors
2. Firebase Console > Firestore for data
3. Firebase Console > Authentication for user status
4. Network tab in browser DevTools for API calls
