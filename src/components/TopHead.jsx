import React from 'react';
import { Search, ShoppingCart, User, MapPin } from 'lucide-react'; 

const TopHead = ({ cartCount }) => {
  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

            <div className="flex items-center space-x-6">
             <div className="text-3xl font-extrabold text-purple-600">
              zepto
              </div>
            <button className="flex items-center text-sm font-semibold text-gray-700 p-2 rounded-md">
                Select Location
            </button>
          </div>

        
          <div className="flex-1 max-w-xl mx-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for over 5000 products"
                className="w-full py-3 pl-12 pr-4 bg-gray-50 border border-gray-200 rounded-l text-sm"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <ShoppingCart className="h-6 w-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span className="text-xs mt-1 font-medium">Cart</span>
          </div>

        </div>
      </div>
    </header>
  );
};

export default TopHead;
