import React from 'react';
import { BarChart3 } from 'lucide-react';

const ResponseLog = ({ responses }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold">Recent Responses</h2>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {responses.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No responses yet. Send a request to begin.
          </p>
        ) : (
          responses.map((response, idx) => (
            <div key={idx} className="bg-gray-50 rounded-lg p-3 text-sm">
              <div className="flex justify-between items-start mb-1">
                <span className="font-mono text-blue-600">{response.id}</span>
                <span className="text-xs text-gray-500">Worker {response.worker}</span>
              </div>
              <p className="text-gray-700">{response.data}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(response.timestamp).toLocaleTimeString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ResponseLog;