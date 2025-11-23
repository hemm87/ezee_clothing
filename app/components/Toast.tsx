'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type = 'success', isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const bgColor = {
    success: 'bg-[#4a4e4d]',
    error: 'bg-red-600',
    info: 'bg-[#333333]'
  }[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed top-24 right-6 z-[9999] max-w-md"
        >
          <div className={`${bgColor} text-[#f5f5f5] px-6 py-4 rounded-sm shadow-2xl border border-white/10 backdrop-blur-xl`}>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium tracking-wide">{message}</p>
              <button
                onClick={onClose}
                className="text-[#f5f5f5]/60 hover:text-[#f5f5f5] transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
