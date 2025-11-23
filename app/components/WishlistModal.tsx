'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../hooks/useToast';
import { WishlistItem } from '../context/WishlistContext';
import Toast from './Toast';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistModal({ isOpen, onClose }: WishlistModalProps) {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast, showToast, hideToast } = useToast();

  const handleMoveToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
    removeFromWishlist(item.id);
    showToast(`${item.name} moved to cart`, 'success');
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] bg-[#0a0a0a] border border-white/10 z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                  <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                    Wishlist
                  </h2>
                  <p className="text-[#f5f5f5]/60 text-sm mt-1">
                    {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-[#f5f5f5] hover:text-[#4a4e4d] transition-colors"
                  aria-label="Close wishlist"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <svg
                      className="w-16 h-16 mx-auto text-[#f5f5f5]/30 mb-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    <p className="text-[#f5f5f5]/60 text-lg">Your wishlist is empty</p>
                    <p className="text-[#f5f5f5]/40 text-sm mt-2">
                      Save items you love for later
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {wishlist.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="flex gap-4 p-4 bg-[#1a1a1a] border border-white/5 hover:border-white/10 transition-colors"
                      >
                        {/* Image */}
                        <div className="w-24 h-32 flex-shrink-0 bg-[#0a0a0a] overflow-hidden relative">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-[#f5f5f5] font-semibold text-lg mb-1">
                              {item.name}
                            </h3>
                            <p className="text-[#f5f5f5]/60 text-sm mb-2">
                              {item.category}
                            </p>
                            <p className="text-[#f5f5f5] font-mono text-lg font-semibold">
                              {item.price}
                            </p>
                          </div>

                          {/* Actions */}
                          <div className="flex gap-3 mt-3">
                            <button
                              onClick={() => handleMoveToCart(item)}
                              className="flex-1 bg-[#f5f5f5] text-[#0a0a0a] py-2 px-4 font-semibold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-colors"
                            >
                              Add to Cart
                            </button>
                            <button
                              onClick={() => {
                                removeFromWishlist(item.id);
                                showToast('Removed from wishlist', 'info');
                              }}
                              className="px-4 py-2 border border-white/20 text-[#f5f5f5] hover:border-red-500 hover:text-red-500 transition-colors"
                              aria-label="Remove from wishlist"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </>
  );
}
