import React from 'react';
import { Zap } from 'lucide-react';

const ControlPanel = ({ 
  loading, 
  error,
  requestCount,
  setRequestCount,
  workerCount,
  setWorkerCount,
  onSingleRequest,
  onMultipleRequests,
  onScaleWorkers
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-yellow-600" />
        <h2 className="text-xl font-semibold">Control Panel</h2>
      </div>

      <div className="space-y-4">
        <button
          onClick={onSingleRequest}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {loading ? 'Processing...' : 'Send Single Request'}
        </button>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Multiple Requests ({requestCount})
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={requestCount}
            onChange={(e) => setRequestCount(Number(e.target.value))}
            className="w-full"
          />
          <button
            onClick={onMultipleRequests}
            disabled={loading}
            className="w-full mt-2 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
          >
            Send {requestCount} Requests
          </button>
        </div>

        <div className="border-t pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Scale Workers ({workerCount})
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={workerCount}
            onChange={(e) => setWorkerCount(Number(e.target.value))}
            className="w-full"
          />
          <button
            onClick={onScaleWorkers}
            className="w-full mt-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Apply Scaling
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;