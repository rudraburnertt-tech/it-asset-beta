'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { assetsApi } from '@/lib/assets';
import { requestsApi } from '@/lib/requests';

export default function ReportsPage() {
  const [assetStats, setAssetStats] = useState<any>(null);
  const [requestStats, setRequestStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const [assetData, requestData] = await Promise.all([
          assetsApi.getStatistics(),
          requestsApi.getStatistics(),
        ]);
        setAssetStats(assetData);
        setRequestStats(requestData);
      } catch (error) {
        console.error('Failed to fetch statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading reports...</div>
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
                IT Asset Management - Reports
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
            <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
            <p className="mt-1 text-sm text-gray-600">
              View system statistics and analytics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Asset Statistics */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Asset Statistics</h3>
              {assetStats && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Assets:</span>
                    <span className="text-sm font-medium">{assetStats.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Active:</span>
                    <span className="text-sm font-medium text-green-600">{assetStats.byStatus.active}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">In Maintenance:</span>
                    <span className="text-sm font-medium text-yellow-600">{assetStats.byStatus.maintenance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Retired:</span>
                    <span className="text-sm font-medium text-red-600">{assetStats.byStatus.retired}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Request Statistics */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Request Statistics</h3>
              {requestStats && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Requests:</span>
                    <span className="text-sm font-medium">{requestStats.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Pending:</span>
                    <span className="text-sm font-medium text-yellow-600">{requestStats.byStatus.pending}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Approved:</span>
                    <span className="text-sm font-medium text-green-600">{requestStats.byStatus.approved}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completed:</span>
                    <span className="text-sm font-medium text-blue-600">{requestStats.byStatus.completed}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">System Overview</h3>
            <p className="text-gray-600">
              This is a placeholder for more detailed reports and analytics. 
              Future versions will include charts, graphs, and detailed reporting capabilities.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
