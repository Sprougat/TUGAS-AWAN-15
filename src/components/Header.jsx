import React from 'react';
import { Server } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <Server className="w-10 h-10 text-blue-600" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Scalable Web Application
        </h1>
      </div>
      <p className="text-gray-600">
        Demonstrasi sistem yang dapat melakukan scaling otomatis dengan load balancing, caching, dan rate limiting
      </p>
    </div>
  );
};

export default Header;