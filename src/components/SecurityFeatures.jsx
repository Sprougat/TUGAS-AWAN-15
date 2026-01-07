import React from 'react';
import { Shield } from 'lucide-react';

const SecurityFeatures = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-green-600" />
        <h2 className="text-xl font-semibold">Security Features</h2>
      </div>
      <ul className="space-y-2 text-sm text-gray-700">
        <li className="flex items-start gap-2">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>Rate Limiting: 10 req/10s per client</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>Request validation & sanitization</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>DDoS protection via queue management</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>Automatic cache invalidation</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>Load balancing across workers</span>
        </li>
      </ul>
    </div>
  );
};

export default SecurityFeatures;