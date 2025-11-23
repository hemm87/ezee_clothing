'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { HiHeart } from 'react-icons/hi';
import QuickViewModal from './QuickViewModal';
import Toast from './Toast';
import { useToast } from '../hooks/useToast';
import { getFeaturedProducts, Product } from '../lib/firestore';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: string;
    category: string;
    image: string;
  };
  index: number;
}

function ProductCard({ product, index }: ProductCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [showQuickView, setShowQuickView] = useState(false);
  const { toast, showToast, hideToast } = useToast();
  const inWishlist = isInWishlist(product.id.toString());

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category
    });
    showToast(`${product.name} added to cart`, 'success');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist({
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    showToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      inWishlist ? 'info' : 'success'
    );
  };

  return (
    <>
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => setShowQuickView(true)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--surface)] mb-4 border border-[var(--border)] hover:border-[var(--primary-light)] transition-colors duration-300">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Quick Add Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          onClick={handleAddToCart}
          className="absolute bottom-4 left-4 right-4 btn-primary text-white py-3 px-6 font-bold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          Quick Add
        </motion.button>

        {/* Wishlist Heart */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleWishlist}
          className="absolute top-4 right-4 glass p-3 hover:bg-[var(--surface-elevated)] transition-all z-10 rounded-lg"
          aria-label="Add to wishlist"
          style={inWishlist ? { background: 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-hover) 100%)', boxShadow: '0 4px 14px 0 rgba(236, 72, 153, 0.5)' } : {}}
        >
          <motion.div
            animate={{ scale: inWishlist ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <HiHeart className={`w-6 h-6 ${inWishlist ? 'text-white' : 'text-[var(--text-secondary)]'}`} />
          </motion.div>
        </motion.button>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="glass text-[var(--text-primary)] text-xs font-mono px-3 py-2 uppercase tracking-wider rounded-lg font-medium">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2.5">
        <h3 className="text-[var(--text-primary)] text-lg font-semibold tracking-tight group-hover:text-[var(--primary-light)] transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-[var(--primary-light)] font-mono text-base tracking-wide font-bold">
            {product.price}
          </p>
          <span className="text-[var(--text-tertiary)] text-xs font-mono uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>
    </motion.div>

    {/* Quick View Modal */}
    <QuickViewModal 
      product={product} 
      isOpen={showQuickView} 
      onClose={() => setShowQuickView(false)} 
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

export default function FeaturedProducts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await getFeaturedProducts(8);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const mappedProducts = products.map((product) => ({
    id: product.id,
    name: product.name,
    price: `₹${product.price.toLocaleString('en-IN')}`,
    category: product.category,
    image: product.image,
  }));

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[var(--background)] relative">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 lg:mb-20 text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-4">
            Featured
            <br />
            <span className="gradient-text">Products</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light max-w-2xl mx-auto">
            Hand-picked essentials for the discerning wardrobe
          </p>
        </motion.div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--primary)]"></div>
            <p className="mt-4 text-[var(--text-secondary)]">Loading products...</p>
          </div>
        ) : mappedProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--text-secondary)]">No products available. Please add some products to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {mappedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
