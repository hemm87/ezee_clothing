'use client';

import { useState } from 'react';
import Link from 'next/link';
import { setupAdminUser } from '../../lib/firestore/setupAdmin';
import { addProduct } from '../../lib/firestore/products';
import { sampleProductData } from '../../lib/firestore/sampleData';
import { FiCheck, FiX, FiLoader } from 'react-icons/fi';

export default function SetupPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [adminSetup, setAdminSetup] = useState<{ success: boolean; message: string } | null>(null);
  const [seedProgress, setSeedProgress] = useState({ current: 0, total: 0 });
  const [seedComplete, setSeedComplete] = useState(false);

  async function handleAdminSetup() {
    setLoading(true);
    try {
      const result = await setupAdminUser();
      setAdminSetup(result);
      if (result.success) {
        setTimeout(() => setStep(2), 1500);
      }
    } catch (error) {
      console.error('Setup error:', error);
      setAdminSetup({
        success: false,
        message: 'Failed to setup admin user',
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleSeedProducts() {
    setLoading(true);
    setSeedProgress({ current: 0, total: sampleProductData.length });

    try {
      for (let i = 0; i < sampleProductData.length; i++) {
        const { ...product } = sampleProductData[i];
        await addProduct(product);
        setSeedProgress({ current: i + 1, total: sampleProductData.length });
      }
      setSeedComplete(true);
      setTimeout(() => setStep(3), 1500);
    } catch (error) {
      console.error('Error seeding products:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-2">Ezee Clothing Setup</h1>
        <p className="text-gray-600 text-center mb-8">
          Initial setup for your e-commerce store
        </p>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > 1 ? <FiCheck className="w-6 h-6" /> : '1'}
            </div>
            <span className="text-sm font-medium">Admin Setup</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-4">
            <div
              className="h-full bg-primary-600 transition-all duration-500"
              style={{ width: step > 1 ? '100%' : '0%' }}
            />
          </div>
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > 2 ? <FiCheck className="w-6 h-6" /> : '2'}
            </div>
            <span className="text-sm font-medium">Seed Products</span>
          </div>
          <div className="flex-1 h-1 bg-gray-200 mx-4">
            <div
              className="h-full bg-primary-600 transition-all duration-500"
              style={{ width: step > 2 ? '100%' : '0%' }}
            />
          </div>
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > 3 ? <FiCheck className="w-6 h-6" /> : '3'}
            </div>
            <span className="text-sm font-medium">Complete</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-6">
          {step === 1 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Step 1: Setup Admin User</h2>
              <p className="text-gray-600 mb-6">
                This will create the admin user with the following credentials:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <p className="font-mono text-sm">
                  <strong>Email:</strong> hemmhjnacts87@gmail.com
                </p>
                <p className="font-mono text-sm">
                  <strong>Password:</strong> passwd@8787
                </p>
              </div>
              {adminSetup && (
                <div
                  className={`mb-4 p-4 rounded-lg ${
                    adminSetup.success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                  }`}
                >
                  {adminSetup.success ? <FiCheck className="inline mr-2" /> : <FiX className="inline mr-2" />}
                  {adminSetup.message}
                </div>
              )}
              <button
                onClick={handleAdminSetup}
                disabled={loading}
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold disabled:opacity-50 flex items-center justify-center mx-auto"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin mr-2" />
                    Setting up...
                  </>
                ) : (
                  'Setup Admin User'
                )}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Step 2: Seed Products</h2>
              <p className="text-gray-600 mb-6">
                This will add {sampleProductData.length} sample products to your store.
              </p>
              {loading && (
                <div className="mb-6">
                  <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div
                      className="bg-primary-600 h-4 rounded-full transition-all duration-300"
                      style={{
                        width: `${(seedProgress.current / seedProgress.total) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    Adding product {seedProgress.current} of {seedProgress.total}...
                  </p>
                </div>
              )}
              {seedComplete && (
                <div className="mb-4 p-4 rounded-lg bg-green-50 text-green-800">
                  <FiCheck className="inline mr-2" />
                  Successfully added {sampleProductData.length} products!
                </div>
              )}
              <button
                onClick={handleSeedProducts}
                disabled={loading || seedComplete}
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold disabled:opacity-50 flex items-center justify-center mx-auto"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin mr-2" />
                    Seeding...
                  </>
                ) : (
                  'Seed Products'
                )}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiCheck className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Setup Complete!</h2>
              <p className="text-gray-600 mb-8">
                Your Ezee Clothing store is now ready. You can access the admin panel and start managing your store.
              </p>
              <div className="space-y-4">
                <a
                  href="/admin"
                  className="block px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                >
                  Go to Admin Panel
                </a>
                <Link
                  href="/"
                  className="block px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  View Store
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
