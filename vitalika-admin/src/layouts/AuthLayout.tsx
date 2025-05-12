import React from 'react';
import { Outlet } from 'react-router-dom';
import { CircleUser } from 'lucide-react';

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-pink-50">
      <header className="py-4 px-6 shadow-sm bg-white">
        <div className="container mx-auto flex items-center">
          <div className="flex items-center space-x-2">
            <CircleUser className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-blue-600">Vitalika Admin</span>
          </div>
        </div>
      </header>
      
      <main className="flex-grow flex items-center justify-center p-6">
        <Outlet />
      </main>
      
      <footer className="py-4 px-6 text-center text-sm text-gray-500">
        <div className="container mx-auto">
          &copy; {new Date().getFullYear()} Vitalika. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;