import React from 'react';
import { Activity } from 'lucide-react';

const SystemMetrics = ({ stats }) => {
  const hitRate = stats.totalRequests > 0 
    ? ((stats.cachedResponses / stats.totalRequests) * 100).toFixed(1)
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold">System Metrics</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Total Requests</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalRequests}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Processed</p>
          <p className="text-2xl font-bold text-green-600">{stats.processedRequests}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Cache Hits</p>
          <p className="text-2xl font-bold text-purple-600">{stats.cachedResponses}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Rejected</p>
          <p className="text-2xl font-bold text-red-600">{stats.rejectedRequests}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <p className="text-sm text-gray-700 mb-1">Active Workers</p>
          <p className="text-3xl font-bold text-blue-700">{stats.workers}</p>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
          <p className="text-sm text-gray-700 mb-1">Cache Size</p>
          <p className="text-3xl font-bold text-purple-700">{stats.cacheSize}</p>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
          <p className="text-sm text-gray-700 mb-1">Cache Hit Rate</p>
          <p className="text-3xl font-bold text-green-700">{hitRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default SystemMetrics;