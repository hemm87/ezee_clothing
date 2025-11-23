'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import CheckoutModal from './CheckoutModal';
import Toast from './Toast';
import { useToast } from '../hooks/useToast';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeFromCart, updateQuantity, cartCount, cartTotal, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  const handleRemoveItem = (id: string, size?: string, color?: string) => {
    removeFromCart(id, size, color);
    showToast('Item removed from cart', 'info');
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] bg-[#0a0a0a] border-l border-white/10 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                  Shopping Bag
                </h2>
                <p className="text-sm text-[#f5f5f5]/60 font-mono mt-1">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"
              >
                <svg
                  className="w-6 h-6 text-[#f5f5f5]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <svg
                    className="w-20 h-20 text-[#f5f5f5]/20 mb-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="8" cy="21" r="1" />
                    <circle cx="19" cy="21" r="1" />
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                  </svg>
                  <p className="text-[#f5f5f5]/60 text-lg mb-2">Your bag is empty</p>
                  <p className="text-[#f5f5f5]/40 text-sm">Add items to get started</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={`${item.id}-${item.size}-${item.color}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex gap-4 bg-[#1a1a1a]/50 border border-white/5 p-4 rounded-sm hover:border-white/10 transition-colors"
                  >
                    {/* Image */}
                    <div className="w-24 h-24 flex-shrink-0 bg-[#333333] rounded overflow-hidden relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[#f5f5f5] font-semibold text-sm mb-1">
                          {item.name}
                        </h3>
                        <p className="text-[#f5f5f5]/60 text-xs mb-2">{item.category}</p>
                        {item.size && (
                          <p className="text-[#f5f5f5]/60 text-xs">Size: {item.size}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 bg-[#333333]/50 rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                          >
                            <span className="text-[#f5f5f5] text-lg">-</span>
                          </button>
                          <span className="text-[#f5f5f5] font-mono text-sm w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                          >
                            <span className="text-[#f5f5f5] text-lg">+</span>
                          </button>
                        </div>

                        {/* Price */}
                        <p className="text-[#f5f5f5] font-mono font-semibold">{item.price}</p>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id, item.size, item.color)}
                      className="self-start w-8 h-8 flex items-center justify-center hover:bg-red-500/20 rounded-full transition-colors"
                    >
                      <svg
                        className="w-4 h-4 text-red-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-white/10 p-6 space-y-4">
                {/* Subtotal */}
                <div className="flex items-center justify-between text-lg">
                  <span className="text-[#f5f5f5]/80">Subtotal</span>
                  <span className="text-[#f5f5f5] font-mono font-bold">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Info */}
                <p className="text-xs text-[#f5f5f5]/50 text-center">
                  Shipping and taxes calculated at checkout
                </p>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-[#f5f5f5] text-[#0a0a0a] py-4 font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-all duration-300"
                >
                  Proceed to Checkout
                </motion.button>

                {/* Clear Cart */}
                <button
                  onClick={clearCart}
                  className="w-full text-[#f5f5f5]/60 hover:text-red-400 text-sm py-2 transition-colors"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartTotal={cartTotal}
      />
      
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </>
  );
}