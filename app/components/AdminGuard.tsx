'use client';

import { useAdmin } from '../hooks/useAdmin';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading, user } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/?login=true');
      } else if (!isAdmin) {
        router.push('/');
      }
    }
  }, [isAdmin, loading, user, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  return <>{children}</>;
}
