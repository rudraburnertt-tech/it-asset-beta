'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Asset } from '@/types/assets';
import { assetsApi } from '@/lib/assets';

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchAssets = async () => {
      try {
        const data = await assetsApi.getAll();
        setAssets(data);
      } catch (error) {
        console.error('Failed to fetch assets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading assets...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                IT Asset Management - Assets
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/dashboard"
                className="text-indigo-600 hover:text-indigo-500"
              >
                Dashboard
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Assets</h2>
            <p className="mt-1 text-sm text-gray-600">
              Manage your IT assets and inventory
            </p>
          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assets.map((asset) => (
                  <div key={asset.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-medium text-gray-900">
                        {asset.name}
                      </h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        asset.status === 'ACTIVE' 
                          ? 'bg-green-100 text-green-800'
                          : asset.status === 'MAINTENANCE'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {asset.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {asset.brand} {asset.model}
                    </p>
                    <p className="text-sm text-gray-500">
                      Tag: {asset.tagNumber}
                    </p>
                    {asset.assignedUser && (
                      <p className="text-sm text-gray-500 mt-1">
                        Assigned to: {asset.assignedUser.name}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              {assets.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No assets found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
