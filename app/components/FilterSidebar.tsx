'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useFilter } from '../context/FilterContext';
import { useState } from 'react';

const categories = ['Ethnic Wear', 'Formal', 'Casual Wear', 'Footwear', 'Accessories'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Olive', hex: '#4a4e4d' },
  { name: 'Beige', hex: '#d4c5a9' },
  { name: 'Maroon', hex: '#800000' },
];

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({ isOpen, onClose }: FilterSidebarProps) {
  const {
    filters,
    toggleCategory,
    toggleSize,
    toggleColor,
    updatePriceRange,
    setSortBy,
    resetFilters,
    hasActiveFilters,
  } = useFilter();

  const [priceMin, setPriceMin] = useState(filters.priceRange[0]);
  const [priceMax, setPriceMax] = useState(filters.priceRange[1]);

  const handlePriceChange = () => {
    updatePriceRange([priceMin, priceMax]);
  };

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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed left-0 top-0 bottom-0 w-full sm:w-96 bg-[#0a0a0a] border-r border-white/10 z-50 overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                  Filters
                </h2>
                <button
                  onClick={onClose}
                  className="text-[#f5f5f5] hover:text-[#4a4e4d] transition-colors"
                  aria-label="Close filters"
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

              {/* Reset Button */}
              {hasActiveFilters && (
                <motion.button
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={resetFilters}
                  className="w-full mb-6 py-3 border border-white/20 text-[#f5f5f5] font-semibold uppercase text-sm tracking-wider hover:bg-white/5 transition-colors"
                >
                  Reset All Filters
                </motion.button>
              )}

              {/* Sort By */}
              <div className="mb-8">
                <h3 className="text-[#f5f5f5] font-bold text-sm uppercase tracking-wider mb-4">
                  Sort By
                </h3>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-low' | 'price-high' | 'newest' | 'popular')}
                  className="w-full bg-[#1a1a1a] text-[#f5f5f5] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#4a4e4d] transition-colors"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-[#f5f5f5] font-bold text-sm uppercase tracking-wider mb-4">
                  Price Range
                </h3>
                <div className="flex gap-3 mb-3">
                  <input
                    type="number"
                    value={priceMin}
                    onChange={(e) => setPriceMin(Number(e.target.value))}
                    onBlur={handlePriceChange}
                    placeholder="Min"
                    className="w-full bg-[#1a1a1a] text-[#f5f5f5] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#4a4e4d] transition-colors"
                  />
                  <input
                    type="number"
                    value={priceMax}
                    onChange={(e) => setPriceMax(Number(e.target.value))}
                    onBlur={handlePriceChange}
                    placeholder="Max"
                    className="w-full bg-[#1a1a1a] text-[#f5f5f5] border border-white/10 px-4 py-3 focus:outline-none focus:border-[#4a4e4d] transition-colors"
                  />
                </div>
                <p className="text-[#f5f5f5]/60 text-xs font-mono">
                  ₹{priceMin.toLocaleString()} - ₹{priceMax.toLocaleString()}
                </p>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-[#f5f5f5] font-bold text-sm uppercase tracking-wider mb-4">
                  Categories
                </h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="w-5 h-5 bg-[#1a1a1a] border border-white/20 checked:bg-[#4a4e4d] checked:border-[#4a4e4d] focus:outline-none transition-colors"
                      />
                      <span className="text-[#f5f5f5] group-hover:text-[#4a4e4d] transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="text-[#f5f5f5] font-bold text-sm uppercase tracking-wider mb-4">
                  Sizes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 border transition-colors ${
                        filters.sizes.includes(size)
                          ? 'bg-[#4a4e4d] border-[#4a4e4d] text-[#f5f5f5]'
                          : 'bg-transparent border-white/20 text-[#f5f5f5] hover:border-[#4a4e4d]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="text-[#f5f5f5] font-bold text-sm uppercase tracking-wider mb-4">
                  Colors
                </h3>
                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => toggleColor(color.name)}
                      className={`group relative w-12 h-12 rounded-full border-2 transition-all ${
                        filters.colors.includes(color.name)
                          ? 'border-[#4a4e4d] scale-110'
                          : 'border-white/20 hover:border-white/40'
                      }`}
                      title={color.name}
                    >
                      <span
                        className="absolute inset-1 rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                      {filters.colors.includes(color.name) && (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 m-auto w-6 h-6 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </motion.svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
