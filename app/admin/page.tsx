'use client';

import { useEffect, useState } from 'react';
import { FiPackage, FiShoppingCart, FiUsers, FiDollarSign, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { COLLECTIONS } from '../lib/firestore/collections';
import LoadingSpinner from '../components/LoadingSpinner';

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  totalRevenue: number;
  pendingOrders: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        // Get products count
        const productsSnap = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
        const totalProducts = productsSnap.size;

        // Get orders
        const ordersSnap = await getDocs(collection(db, COLLECTIONS.ORDERS));
        const totalOrders = ordersSnap.size;
        
        // Calculate revenue and pending orders
        let totalRevenue = 0;
        let pendingOrders = 0;
        ordersSnap.forEach((doc) => {
          const order = doc.data();
          totalRevenue += order.total || 0;
          if (order.status === 'pending' || order.status === 'processing') {
            pendingOrders++;
          }
        });

        // Get users count
        const usersSnap = await getDocs(collection(db, COLLECTIONS.USERS));
        const totalUsers = usersSnap.size;

        setStats({
          totalProducts,
          totalOrders,
          totalUsers,
          totalRevenue,
          pendingOrders,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      name: 'Total Products',
      value: stats.totalProducts,
      icon: FiPackage,
      color: 'bg-blue-500',
    },
    {
      name: 'Total Orders',
      value: stats.totalOrders,
      icon: FiShoppingCart,
      color: 'bg-green-500',
    },
    {
      name: 'Total Users',
      value: stats.totalUsers,
      icon: FiUsers,
      color: 'bg-purple-500',
    },
    {
      name: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'bg-yellow-500',
    },
    {
      name: 'Pending Orders',
      value: stats.pendingOrders,
      icon: FiTrendingUp,
      color: 'bg-red-500',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome to your admin dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/admin/products/new"
            className="flex items-center justify-center px-6 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            <FiPackage className="w-5 h-5 mr-2" />
            Add Product
          </a>
          <a
            href="/admin/orders"
            className="flex items-center justify-center px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            <FiShoppingCart className="w-5 h-5 mr-2" />
            View Orders
          </a>
          <a
            href="/admin/users"
            className="flex items-center justify-center px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
          >
            <FiUsers className="w-5 h-5 mr-2" />
            Manage Users
          </a>
          <a
            href="/admin/analytics"
            className="flex items-center justify-center px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            <FiBarChart2 className="w-5 h-5 mr-2" />
            View Analytics
          </a>
        </div>
      </div>
    </div>
  );
}
