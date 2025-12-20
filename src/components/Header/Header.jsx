import React from 'react';
import { Globe, Lock } from 'lucide-react';

export default function FitzdoHeader() {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-baseline w-[200px]">
          <h1 className="text-3xl font-bold text-gray-900">FITZDO</h1>
          <span className="ml-2 text-sm font-medium text-gray-500">
            & BUSINESS
          </span>
        </div>

        {/* Right side navigation */}
        <div className="flex items-center space-x-6 w-[200px]">
          {/* Country Selector */}
          <button className="flex items-center space-x-2 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
            <img
              src="https://flagcdn.com/w40/in.png"
              alt="India"
              className="w-5 h-4 object-cover rounded-sm"
            />
            <span className="text-sm font-medium text-gray-700">IN</span>
          </button>

          {/* Language Selector */}
          <button className="flex items-center space-x-2 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors">
            <Globe className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">EN</span>
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-200" />

          {/* Security Badge */}
          <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-md">
            <span className="text-sm font-medium text-gray-700">
              Fitzdo is Secure
            </span>
            <Lock className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
}