// Firestore Service - Main Export
// Import all services and export them from a single file

export * from './types';
export * from './collections';
export * from './products';
export * from './cart';
export * from './wishlist';
export * from './orders';
export * from './reviews';
export * from './newsletter';
export * from './users';
export * from './setupAdmin';

// Re-export commonly used functions
export {
  // Products
  getAllProducts,
  getProductById,
  getFeaturedProducts,
  filterProducts,
  searchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from './products';

export {
  // Cart
  getUserCart,
  addToCart,
  updateCartItemQuantity,
  removeFromCart,
  clearCart,
} from './cart';

export {
  // Wishlist
  getUserWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  isInWishlist,
} from './wishlist';

export {
  // Orders
  createOrder,
  getOrderById,
  getUserOrders,
  updateOrderStatus,
  updateOrderTracking,
  cancelOrder,
  getAllOrders,
} from './orders';

export {
  // Reviews
  getProductReviews,
  getUserReviews,
  addReview,
  updateReview,
  deleteReview,
  markReviewHelpful,
  getProductAverageRating,
} from './reviews';

export {
  // Newsletter
  subscribeToNewsletter,
  unsubscribeFromNewsletter,
  updateNewsletterPreferences,
  getAllSubscribers,
  getActiveSubscribers,
  isSubscribed,
} from './newsletter';
