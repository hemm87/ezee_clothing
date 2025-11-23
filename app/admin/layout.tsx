'use client';

import AdminGuard from '../components/AdminGuard';
import AdminSidebar from '../components/AdminSidebar';

export const runtime = 'edge';
export const preferredRegion = 'auto';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">
        <AdminSidebar />
        {/* Main Content */}
        <div className="pl-64">
          <main className="p-8">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
