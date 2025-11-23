'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'processing' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';
  total: string;
  items: {
    id: string;
    name: string;
    image: string;
    price: string;
    quantity: number;
  }[];
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const sampleOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    date: '2024-11-20',
    status: 'out-for-delivery',
    total: '₹8,999',
    items: [
      {
        id: '1',
        name: 'Bandhgala Jacket',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
        price: '₹8,999',
        quantity: 1,
      },
    ],
    trackingNumber: 'TRK123456789',
    estimatedDelivery: '2024-11-24',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    date: '2024-11-15',
    status: 'delivered',
    total: '₹6,098',
    items: [
      {
        id: '2',
        name: 'Premium Cotton Kurta',
        image: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=600&q=80',
        price: '₹1,299',
        quantity: 1,
      },
      {
        id: '3',
        name: 'Denim Jacket',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
        price: '₹3,499',
        quantity: 1,
      },
    ],
    trackingNumber: 'TRK987654321',
    estimatedDelivery: '2024-11-18',
  },
];

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderTracking({ isOpen, onClose }: OrderTrackingProps) {
  const { user } = useAuth();
  const [orders] = useState<Order[]>(sampleOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return 'text-blue-400 bg-blue-400/10';
      case 'shipped':
        return 'text-purple-400 bg-purple-400/10';
      case 'out-for-delivery':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'delivered':
        return 'text-green-400 bg-green-400/10';
      case 'cancelled':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-[#f5f5f5]/60 bg-[#f5f5f5]/10';
    }
  };

  const getStatusSteps = (status: Order['status']) => {
    const steps = [
      { label: 'Order Placed', status: 'processing' },
      { label: 'Shipped', status: 'shipped' },
      { label: 'Out for Delivery', status: 'out-for-delivery' },
      { label: 'Delivered', status: 'delivered' },
    ];

    const statusIndex = steps.findIndex((step) => step.status === status);
    return steps.map((step, index) => ({
      ...step,
      completed: index <= statusIndex,
      active: index === statusIndex,
    }));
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-4xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-2xl font-black text-[#f5f5f5] uppercase tracking-tight">
                {selectedOrder ? 'Order Details' : 'My Orders'}
              </h2>
              <button
                onClick={() => {
                  if (selectedOrder) {
                    setSelectedOrder(null);
                  } else {
                    onClose();
                  }
                }}
                className="text-[#f5f5f5] hover:text-[#4a4e4d] transition-colors"
                aria-label={selectedOrder ? 'Back to orders' : 'Close'}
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
                    d={selectedOrder ? 'M10 19l-7-7m0 0l7-7m-7 7h18' : 'M6 18L18 6M6 6l12 12'}
                  />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {!user ? (
                <div className="text-center py-12">
                  <p className="text-[#f5f5f5]/60 text-lg">Please login to view your orders</p>
                </div>
              ) : selectedOrder ? (
                <div className="space-y-6">
                  {/* Order Info */}
                  <div className="bg-[#1a1a1a] border border-white/10 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-[#f5f5f5] font-bold text-xl mb-2">
                          {selectedOrder.orderNumber}
                        </h3>
                        <p className="text-[#f5f5f5]/60 text-sm">
                          Placed on {new Date(selectedOrder.date).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider ${getStatusColor(
                          selectedOrder.status
                        )}`}
                      >
                        {selectedOrder.status.replace('-', ' ')}
                      </span>
                    </div>
                    {selectedOrder.trackingNumber && (
                      <p className="text-[#f5f5f5]/60 text-sm">
                        Tracking: <span className="font-mono text-[#f5f5f5]">{selectedOrder.trackingNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* Tracking Steps */}
                  {selectedOrder.status !== 'cancelled' && (
                    <div className="bg-[#1a1a1a] border border-white/10 p-6">
                      <h4 className="text-[#f5f5f5] font-bold text-lg mb-6">Tracking</h4>
                      <div className="relative">
                        {getStatusSteps(selectedOrder.status).map((step, index, arr) => (
                          <div key={step.label} className="flex items-start mb-8 last:mb-0">
                            <div className="relative flex flex-col items-center mr-4">
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                  step.completed
                                    ? 'bg-green-500'
                                    : step.active
                                    ? 'bg-yellow-500'
                                    : 'bg-[#333333]'
                                }`}
                              >
                                {step.completed ? (
                                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                ) : (
                                  <span className="text-white font-bold">{index + 1}</span>
                                )}
                              </motion.div>
                              {index < arr.length - 1 && (
                                <div
                                  className={`w-0.5 h-16 mt-2 ${
                                    step.completed ? 'bg-green-500' : 'bg-[#333333]'
                                  }`}
                                />
                              )}
                            </div>
                            <div className="flex-1 pt-2">
                              <p
                                className={`font-semibold mb-1 ${
                                  step.active ? 'text-yellow-400' : step.completed ? 'text-[#f5f5f5]' : 'text-[#f5f5f5]/40'
                                }`}
                              >
                                {step.label}
                              </p>
                              {step.active && selectedOrder.estimatedDelivery && (
                                <p className="text-[#f5f5f5]/60 text-sm">
                                  Estimated delivery: {new Date(selectedOrder.estimatedDelivery).toLocaleDateString('en-IN')}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Items */}
                  <div className="bg-[#1a1a1a] border border-white/10 p-6">
                    <h4 className="text-[#f5f5f5] font-bold text-lg mb-4">Items</h4>
                    <div className="space-y-4">
                      {selectedOrder.items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="w-20 h-24 bg-[#0a0a0a] overflow-hidden relative">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-[#f5f5f5] font-semibold mb-1">{item.name}</h5>
                            <p className="text-[#f5f5f5]/60 text-sm mb-2">Quantity: {item.quantity}</p>
                            <p className="text-[#f5f5f5] font-mono font-semibold">{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                      <span className="text-[#f5f5f5] font-semibold text-lg">Total</span>
                      <span className="text-[#f5f5f5] font-mono font-bold text-xl">{selectedOrder.total}</span>
                    </div>
                  </div>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12">
                  <svg
                    className="w-16 h-16 mx-auto text-[#f5f5f5]/30 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                  <p className="text-[#f5f5f5]/60 text-lg">No orders yet</p>
                  <p className="text-[#f5f5f5]/40 text-sm mt-2">Start shopping to see your orders here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#1a1a1a] border border-white/10 p-6 hover:border-white/20 transition-colors cursor-pointer"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-[#f5f5f5] font-bold text-lg mb-1">{order.orderNumber}</h3>
                          <p className="text-[#f5f5f5]/60 text-sm">
                            {new Date(order.date).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status.replace('-', ' ')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-[#f5f5f5]/60 text-sm">
                          {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                        </p>
                        <p className="text-[#f5f5f5] font-mono font-bold text-lg">{order.total}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
