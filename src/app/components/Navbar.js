"use client";

import { useState } from "react";
import { MagnifyingGlassIcon, Bars3Icon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo and Menu */}
        <div className="flex items-center space-x-3 md:space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-full lg:hidden">
            <Bars3Icon className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 text-white p-1.5 md:p-2 rounded-lg">
              <span className="font-bold text-lg md:text-xl">🍳</span>
            </div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              CookTube
            </h1>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-3 md:mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 md:px-4 py-2 pl-3 md:pl-4 pr-10 md:pr-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm md:text-base"
            />
            <button className="absolute right-0 top-0 h-full px-3 md:px-4 bg-gray-100 hover:bg-gray-200 rounded-r-full border-l border-gray-300">
              <MagnifyingGlassIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="hidden sm:block px-3 md:px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 text-sm">
            Sign In
          </button>
          <div className="w-7 h-7 md:w-8 md:h-8 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-xs md:text-sm">U</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
