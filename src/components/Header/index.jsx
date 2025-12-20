import React from 'react';
import { Search } from 'lucide-react';

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm px-6 py-4 mb-6">
      
      <div className="grid grid-cols-[240px_1fr_240px] items-center">
        
        <h1 className="text-2xl font-bold text-gray-900">
          Product List
        </h1>

        
        <div className="flex justify-end">
          <div className="relative w-[420px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search for Bookings, Enquiries, Staffs & Clients"
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <div className="text-right leading-tight">
            <div className="text-sm font-semibold text-gray-900">
              Tony Stark Jr.
            </div>
            <div className="text-xs text-gray-500">
              Super-Admin
            </div>
          </div>

          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tony"
            alt="User"
            className="w-10 h-10 rounded-full bg-gray-200"
          />
        </div>

      </div>
    </div>
  );
};

export default Header;
