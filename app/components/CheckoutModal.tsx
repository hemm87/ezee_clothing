'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface CheckoutPageProps {
  isOpen: boolean;
  onClose: () => void;
  cartTotal: number;
}

export default function CheckoutModal({ isOpen, onClose, cartTotal }: CheckoutPageProps) {
  const [step, setStep] = useState<'address' | 'payment'>('address');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
  });
  const [selectedPayment, setSelectedPayment] = useState('');

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      icon: '📱',
      subtitle: 'Google Pay, PhonePe, Paytm & more',
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: '💳',
      subtitle: 'Visa, Mastercard, RuPay, Amex',
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      subtitle: 'All major banks supported',
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      subtitle: '₹50 additional charge',
    },
  ];

  const handleSubmit = () => {
    if (step === 'address') {
      setStep('payment');
    } else {
      // Process payment
      alert('Order placed successfully!');
      onClose();
    }
  };

  if (!isOpen) return null;

  const delivery = 0;
  const codCharge = selectedPayment === 'cod' ? 50 : 0;
  const total = cartTotal + delivery + codCharge;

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
        {/* Header */}
        <div className="sticky top-0 bg-[#0a0a0a] border-b border-white/10 p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
              Checkout
            </h2>
            <p className="text-sm text-[#f5f5f5]/60 font-mono mt-1">
              {step === 'address' ? 'Step 1 of 2: Delivery Address' : 'Step 2 of 2: Payment'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-[#f5f5f5]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-2 p-6 space-y-6">
            {step === 'address' ? (
              <>
                <h3 className="text-lg font-bold text-[#f5f5f5] uppercase tracking-tight">
                  Delivery Address
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#1a1a1a]/50 border border-white/10 text-[#f5f5f5] px-4 py-3.5 focus:border-[#4a4e4d] focus:outline-none transition-all duration-300 rounded-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                        Phone Number *
                      </label>
                      <div className="flex gap-2">
                        <span className="bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-3 py-3 font-mono">
                          +91
                        </span>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          maxLength={10}
                          className="flex-1 bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                      Address *
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows={3}
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none resize-none"
                      placeholder="House No., Building Name, Street, Area"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                        Pincode *
                      </label>
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        maxLength={6}
                        className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                      State *
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                      required
                    >
                      <option value="">Select State</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="West Bengal">West Bengal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.landmark}
                      onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                      placeholder="Near landmark"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-bold text-[#f5f5f5] uppercase tracking-tight">
                  Select Payment Method
                </h3>

                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-5 border rounded-sm ${
                        selectedPayment === method.id
                          ? 'border-[#4a4e4d] bg-[#4a4e4d]/10'
                          : 'border-white/10 hover:border-white/20'
                      } transition-all flex items-center gap-4 text-left`}
                    >
                      <span className="text-3xl">{method.icon}</span>
                      <div className="flex-1">
                        <p className="text-[#f5f5f5] font-semibold">{method.name}</p>
                        <p className="text-[#f5f5f5]/60 text-sm">{method.subtitle}</p>
                      </div>
                      {selectedPayment === method.id && (
                        <svg className="w-6 h-6 text-[#4a4e4d]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>

                {selectedPayment === 'upi' && (
                  <div className="mt-4">
                    <label className="block text-sm font-mono text-[#f5f5f5]/80 uppercase mb-2">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      className="w-full bg-[#333333]/30 border border-white/10 text-[#f5f5f5] px-4 py-3 focus:border-[#4a4e4d] focus:outline-none"
                    />
                  </div>
                )}
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 bg-[#333333]/10 p-6 border-l border-white/10">
            <h3 className="text-lg font-bold text-[#f5f5f5] uppercase tracking-tight mb-4">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#f5f5f5]/80">
                <span>Subtotal</span>
                <span className="font-mono">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#f5f5f5]/80">
                <span>Delivery</span>
                <span className="font-mono text-green-400">FREE</span>
              </div>
              {codCharge > 0 && (
                <div className="flex justify-between text-[#f5f5f5]/80">
                  <span>COD Charges</span>
                  <span className="font-mono">₹{codCharge}</span>
                </div>
              )}
              <div className="border-t border-white/10 pt-3 flex justify-between text-lg font-bold text-[#f5f5f5]">
                <span>Total</span>
                <span className="font-mono">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="w-full mt-6 bg-[#f5f5f5] text-[#0a0a0a] py-4 font-bold text-sm uppercase tracking-wider hover:bg-[#4a4e4d] hover:text-[#f5f5f5] transition-all"
            >
              {step === 'address' ? 'Continue to Payment' : 'Place Order'}
            </motion.button>

            {step === 'payment' && (
              <button
                onClick={() => setStep('address')}
                className="w-full mt-3 text-[#f5f5f5]/60 hover:text-[#f5f5f5] py-2 text-sm transition-colors"
              >
                ← Back to Address
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
