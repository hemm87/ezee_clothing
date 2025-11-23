'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  rating?: number;
  reviews?: number;
  sizes?: string[];
  colors?: string[];
}

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (id: string) => void;
}

export default function CompareModal({ isOpen, onClose, products, onRemove }: CompareModalProps) {
  return (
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
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-6xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                Compare Products
              </h2>
              <button
                onClick={onClose}
                className="text-[#f5f5f5] hover:text-[#4a4e4d] transition-colors"
                aria-label="Close compare"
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
            <div className="p-6 overflow-x-auto max-h-[calc(90vh-120px)]">
              {products.length === 0 ? (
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
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <p className="text-[#f5f5f5]/60 text-lg">No products to compare</p>
                  <p className="text-[#f5f5f5]/40 text-sm mt-2">
                    Add products to start comparing
                  </p>
                </div>
              ) : (
                <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${Math.min(products.length, 3)}, 1fr)` }}>
                  {products.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#1a1a1a] border border-white/5 overflow-hidden"
                    >
                      {/* Image */}
                      <div className="relative aspect-[3/4] bg-[#0a0a0a]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                        <button
                          onClick={() => onRemove(product.id)}
                          className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white p-2 hover:bg-red-500 transition-colors"
                          aria-label="Remove from comparison"
                        >
                          <svg
                            className="w-4 h-4"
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

                      {/* Details */}
                      <div className="p-4 space-y-4">
                        <div>
                          <h3 className="text-[#f5f5f5] font-semibold text-lg mb-2">
                            {product.name}
                          </h3>
                          <p className="text-[#f5f5f5] font-mono text-xl font-bold">
                            {product.price}
                          </p>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between py-2 border-t border-white/10">
                            <span className="text-[#f5f5f5]/60">Category</span>
                            <span className="text-[#f5f5f5] font-semibold">{product.category}</span>
                          </div>
                          
                          {product.rating && (
                            <div className="flex justify-between py-2 border-t border-white/10">
                              <span className="text-[#f5f5f5]/60">Rating</span>
                              <span className="text-[#f5f5f5] font-semibold">
                                ⭐ {product.rating}/5 ({product.reviews} reviews)
                              </span>
                            </div>
                          )}

                          {product.sizes && (
                            <div className="py-2 border-t border-white/10">
                              <span className="text-[#f5f5f5]/60 block mb-2">Available Sizes</span>
                              <div className="flex flex-wrap gap-1">
                                {product.sizes.map((size) => (
                                  <span
                                    key={size}
                                    className="px-2 py-1 bg-[#0a0a0a] text-[#f5f5f5] text-xs border border-white/10"
                                  >
                                    {size}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {product.colors && (
                            <div className="py-2 border-t border-white/10">
                              <span className="text-[#f5f5f5]/60 block mb-2">Available Colors</span>
                              <div className="flex flex-wrap gap-2">
                                {product.colors.map((color) => (
                                  <span
                                    key={color}
                                    className="text-[#f5f5f5] text-xs"
                                  >
                                    {color}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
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
  );
}
