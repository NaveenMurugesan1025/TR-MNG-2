import React from 'react';
import { BookOpen, Home } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-2">
              <BookOpen className="text-blue-600" size={24} />
            </div>
            <div>
              <h1 className="text-white text-xl font-bold">Training Manager</h1>
              <p className="text-blue-100 text-xs">Professional Learning Platform</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-blue-100 hover:text-white transition font-medium">
              Dashboard
            </a>
            <a href="#" className="text-blue-100 hover:text-white transition font-medium">
              Management
            </a>
            <a href="#" className="text-blue-100 hover:text-white transition font-medium">
              Reports
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
