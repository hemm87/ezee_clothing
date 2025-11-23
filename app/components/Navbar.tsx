'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { HiMenuAlt3, HiX, HiSearch, HiHeart, HiShoppingBag, HiUser, HiFilter } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import CartSidebar from './CartSidebar';
import SearchModal from './SearchModal';
import AuthModal from './AuthModal';
import WishlistModal from './WishlistModal';
import FilterSidebar from './FilterSidebar';
import OrderTracking from './OrderTracking';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, userData, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      setShowUserDropdown(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border)] shadow-xl"
        style={{ boxShadow: 'var(--shadow-lg)' }}
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Hamburger Menu */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative z-50 text-[var(--text-primary)] hover:text-[var(--primary-light)] transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <HiX className="w-7 h-7 sm:w-8 sm:h-8" />
              ) : (
                <HiMenuAlt3 className="w-7 h-7 sm:w-8 sm:h-8" />
              )}
            </motion.button>

            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="absolute left-1/2 transform -translate-x-1/2"
            >
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold tracking-tight gradient-text">
                EzeeClothing
              </h1>
            </motion.div>

            {/* Right Icons */}
            <div className="flex items-center gap-3 sm:gap-5">
              {/* Filter Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsFilterOpen(true)}
                className="relative group hidden sm:block text-[var(--text-primary)] hover:text-[var(--primary-light)] transition-colors"
                aria-label="Filters"
              >
                <HiFilter className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.button>

              {/* Search Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsSearchOpen(true)}
                className="relative group text-[var(--text-primary)] hover:text-[var(--primary-light)] transition-colors"
                aria-label="Search"
              >
                <HiSearch className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.button>

              {/* Wishlist Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsWishlistOpen(true)}
                className="relative group text-[var(--text-primary)] hover:text-[var(--secondary-light)] transition-colors"
                aria-label="Wishlist"
              >
                <HiHeart className="w-6 h-6 sm:w-7 sm:h-7" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-[var(--secondary)] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg"
                    style={{ boxShadow: '0 4px 14px 0 rgba(236, 72, 153, 0.39)' }}
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </motion.button>

              {/* User Icon / Profile Dropdown */}
              <div className="relative hidden sm:block">
                {user ? (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowUserDropdown(!showUserDropdown)}
                      className="relative group flex items-center gap-2"
                      aria-label="Account"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] flex items-center justify-center text-white font-bold text-sm shadow-lg" style={{ boxShadow: 'var(--shadow-glow)' }}>
                        {userData?.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      </div>
                    </motion.button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {showUserDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 top-full mt-2 w-56 bg-[var(--surface)] border border-[var(--border)] shadow-xl z-50"
                          style={{ boxShadow: 'var(--shadow-xl)' }}
                        >
                          <div className="p-5 border-b border-[var(--border)]">
                            <p className="text-[var(--text-primary)] font-bold text-sm tracking-tight">{userData?.displayName || 'User'}</p>
                            <p className="text-[var(--text-tertiary)] text-xs truncate mt-1 font-mono">{user.email}</p>
                          </div>
                          <div className="py-2">
                            <button 
                              onClick={() => {
                                setIsOrderTrackingOpen(true);
                                setShowUserDropdown(false);
                              }}
                              className="w-full text-left px-5 py-3 text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-all duration-200 text-sm font-medium"
                            >
                              My Orders
                            </button>
                            <button 
                              onClick={() => {
                                setIsWishlistOpen(true);
                                setShowUserDropdown(false);
                              }}
                              className="w-full text-left px-5 py-3 text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-all duration-200 text-sm font-medium"
                            >
                              Wishlist
                            </button>
                            <button className="w-full text-left px-5 py-3 text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-all duration-200 text-sm font-medium">
                              Profile Settings
                            </button>
                          </div>
                          <div className="border-t border-[var(--border)] py-2">
                            <button 
                              onClick={handleLogout}
                              className="w-full text-left px-4 py-2 text-[var(--error)] hover:bg-[var(--surface-elevated)] transition-colors text-sm flex items-center gap-2"
                            >
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsAuthOpen(true)}
                    className="relative group text-[var(--text-primary)] hover:text-[var(--primary-light)] transition-colors"
                    aria-label="Login"
                  >
                    <HiUser className="w-6 h-6 sm:w-7 sm:h-7" />
                  </motion.button>
                )}
              </div>

              {/* Cart Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCartOpen(true)}
                className="relative group text-[var(--text-primary)] hover:text-[var(--primary-light)] transition-colors"
                aria-label="Cart"
              >
                <HiShoppingBag className="w-6 h-6 sm:w-7 sm:h-7" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-[var(--primary)] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                    style={{ boxShadow: 'var(--shadow-glow)' }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen Menu Overlay */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isMenuOpen ? 0 : '-100%' }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="fixed inset-0 z-40 bg-[var(--background)] flex items-center justify-center"
      >
        <div className="text-center space-y-6 sm:space-y-8">
          {['New Arrivals', 'Ethnic Wear', 'Formal Suits', 'Accessories', 'Festive Collection', 'Sale'].map(
            (item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  y: isMenuOpen ? 0 : 20,
                }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10, color: '#4a4e4d' }}
                onClick={() => setIsMenuOpen(false)}
                className="block text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-[var(--text-primary)] uppercase tracking-tight hover:text-[var(--primary-light)] transition-colors"
              >
                {item}
              </motion.a>
            )
          )}
        </div>
      </motion.div>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      {/* Wishlist Modal */}
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />

      {/* Filter Sidebar */}
      <FilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

      {/* Order Tracking */}
      <OrderTracking isOpen={isOrderTrackingOpen} onClose={() => setIsOrderTrackingOpen(false)} />
    </>
  );
}
