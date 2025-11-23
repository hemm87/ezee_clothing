'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import SizeGuideModal from './SizeGuideModal';

interface QuickViewModalProps {
  product: {
    id: string;
    name: string;
    price: string;
    category: string;
    image: string;
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Black');
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const { addToCart } = useCart();

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'Navy', hex: '#1e3a8a' },
    { name: 'Olive', hex: '#4a4e4d' },
    { name: 'Maroon', hex: '#881337' },
  ];

  const handleAddToCart = () => {
    addToCart({
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      size: selectedSize,
      color: selectedColor,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#0a0a0a] border border-white/10 shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square bg-[#333333]">
            <Image 
              src={product.image} 
              alt={product.name} 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
              priority
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 rounded-full transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Details */}
          <div className="p-8 space-y-6">
            {/* Header */}
            <div>
              <p className="text-sm font-mono text-[#4a4e4d] uppercase tracking-wider mb-2">
                {product.category}
              </p>
              <h2 className="text-3xl font-black text-[#f5f5f5] uppercase tracking-tight mb-3">
                {product.name}
              </h2>
              <p className="text-2xl font-mono font-bold text-[#f5f5f5]">{product.price}</p>
            </div>

            {/* Description */}
            <p className="text-[#f5f5f5]/70 text-sm leading-relaxed">
              Premium quality menswear designed for comfort and style. Made with finest fabrics
              and attention to detail. Perfect for any occasion.
            </p>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-mono text-[#f5f5f5] uppercase tracking-wider">
                  Select Size
                </label>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-xs text-[#4a4e4d] hover:underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border ${
                      selectedSize === size
                        ? 'border-[#4a4e4d] bg-[#4a4e4d] text-[#f5f5f5]'
                        : 'border-white/20 text-[#f5f5f5]/60 hover:border-white/40'
                    } font-bold text-sm transition-all`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <label className="text-sm font-mono text-[#f5f5f5] uppercase tracking-wider mb-3 block">
                Select Color: <span className="text-[#4a4e4d]">{selectedColor}</span>
              </label>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full border-2 ${
                      selectedColor === color.name ? 'border-[#4a4e4d] scale-110' : 'border-white/20'
                    } transition-all`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-sm font-mono text-[#f5f5f5] uppercase tracking-wider mb-3 block">
                Quantity
              </label>
              <div className="flex items-center gap-3 bg-[#333333]/30 inline-flex rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-[#f5f5f5] text-lg">-</span>
                </button>
                <span className="text-[#f5f5f5] font-mono text-lg w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-[#f5f5f5] text-lg">+</span>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full bg-[#f5f5f5] text-[#0a0a0a] py-4 font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-all duration-300"
            >
              Add to Cart - {product.price}
            </motion.button>

            {/* Additional Info */}
            <div className="border-t border-white/10 pt-6 space-y-3 text-sm text-[#f5f5f5]/60">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Free shipping on orders above ₹999</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Easy 30-day returns</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>100% authentic products</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Size Guide Modal */}
      <SizeGuideModal isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} />
    </>
  );
}
