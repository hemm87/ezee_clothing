'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, loginWithGoogle } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.email, formData.password, formData.name, formData.phone);
      }
      onClose();
      // Reset form
      setFormData({ name: '', email: '', phone: '', password: '' });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Google login failed';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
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
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#0a0a0a] border border-white/10 shadow-2xl w-full max-w-md rounded-sm"
          >
            {/* Header */}
            <div className="border-b border-white/10 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                {isLogin ? 'Login' : 'Sign Up'}
              </h2>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-[#f5f5f5]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Toggle */}
              <div className="flex gap-2 bg-[#333333]/30 p-1 rounded">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider transition-all ${
                    isLogin
                      ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                      : 'text-[#f5f5f5]/60 hover:text-[#f5f5f5]'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider transition-all ${
                    !isLogin
                      ? 'bg-[#f5f5f5] text-[#0a0a0a]'
                      : 'text-[#f5f5f5]/60 hover:text-[#f5f5f5]'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded text-sm">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none transition-colors"
                      placeholder="Enter your name"
                      required={!isLogin}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase tracking-wider mb-2">
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none transition-colors"
                    placeholder="Email or 10-digit phone"
                    required
                  />
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <span className="bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 font-mono">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="flex-1 bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none transition-colors"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        required={!isLogin}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase tracking-wider mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none transition-colors"
                    placeholder="Enter password"
                    required
                  />
                </div>

                {isLogin && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-[#f5f5f5]/60 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" />
                      Remember me
                    </label>
                    <button type="button" className="text-[#4a4e4d] hover:underline">
                      Forgot password?
                    </button>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#f5f5f5] text-[#0a0a0a] py-4 font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Please wait...' : (isLogin ? 'Login' : 'Create Account')}
                </motion.button>
              </form>

              {/* Social Login */}
              <div className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-[#0a0a0a] text-[#f5f5f5]/40 font-mono">OR</span>
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full bg-white text-black py-3 px-4 font-semibold text-sm flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </button>
              </div>

              {/* Terms */}
              {!isLogin && (
                <p className="text-xs text-[#f5f5f5]/40 text-center leading-relaxed">
                  By creating an account, you agree to our{' '}
                  <a href="#" className="text-[#4a4e4d] hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-[#4a4e4d] hover:underline">
                    Privacy Policy
                  </a>
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
