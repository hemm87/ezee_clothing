'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useToast } from '../hooks/useToast';
import Toast from './Toast';
import { subscribeToNewsletter } from '../lib/firestore';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await subscribeToNewsletter(email);
      
      if (success) {
        showToast('Successfully subscribed to newsletter! 🎉', 'success');
        setEmail('');
      } else {
        showToast('Already subscribed or error occurred', 'error');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      showToast('Failed to subscribe. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[var(--text-primary)] tracking-tight mb-4">
              Join Our <span className="gradient-text">Community</span>
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Get exclusive access to new collections, special offers, and style tips delivered to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-[var(--surface-elevated)] border-2 border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary)] transition-colors rounded-lg"
                  disabled={isLoading}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary px-8 py-4 text-white font-bold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
                </motion.button>
              </div>
              <p className="text-[var(--text-muted)] text-xs mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </>
  );
}
