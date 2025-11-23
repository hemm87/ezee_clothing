'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const popularSearches = [
    'Kurta',
    'Formal Shirts',
    'Jeans',
    'Ethnic Jackets',
    'Wedding Collection',
    'Cotton T-Shirts',
  ];

  const recentSearches = ['Bandhgala', 'Nehru Jacket', 'Silk Kurta'];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Search Modal */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          >
            <div className="max-w-4xl mx-auto p-6">
              {/* Search Input */}
              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#f5f5f5]/40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, categories..."
                  autoFocus
                  className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] pl-12 pr-12 py-4 text-lg focus:border-[#4a4e4d] focus:outline-none transition-colors"
                />
                <button
                  onClick={onClose}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#f5f5f5]/60 hover:text-[#f5f5f5]"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Search Suggestions */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Popular Searches */}
                <div>
                  <h3 className="text-sm font-mono text-[#f5f5f5]/60 uppercase tracking-wider mb-4">
                    Popular Searches
                  </h3>
                  <div className="space-y-2">
                    {popularSearches.map((item) => (
                      <button
                        key={item}
                        onClick={() => setSearchQuery(item)}
                        className="block w-full text-left text-[#f5f5f5] hover:text-[#4a4e4d] py-2 transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Searches */}
                <div>
                  <h3 className="text-sm font-mono text-[#f5f5f5]/60 uppercase tracking-wider mb-4">
                    Recent Searches
                  </h3>
                  <div className="space-y-2">
                    {recentSearches.map((item) => (
                      <button
                        key={item}
                        onClick={() => setSearchQuery(item)}
                        className="block w-full text-left text-[#f5f5f5] hover:text-[#4a4e4d] py-2 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-4 h-4 text-[#f5f5f5]/40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
