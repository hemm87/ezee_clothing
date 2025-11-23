'use client';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BentoGrid from './components/BentoGrid';
import FeaturedProducts from './components/FeaturedProducts';
import Newsletter from './components/Newsletter';
import ProductReviews from './components/ProductReviews';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { FilterProvider } from './context/FilterContext';

export default function Home() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <FilterProvider>
            <main className="min-h-screen" style={{ background: 'linear-gradient(135deg, var(--background) 0%, #0D0E12 100%)' }}>
              <Navbar />
              <HeroSection />
              <BentoGrid />
              <FeaturedProducts />
              <ProductReviews productId="featured" productName="Featured Products" />
              <Newsletter />
              <Footer />
            </main>
          </FilterProvider>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
