import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  Flame, 
  ShoppingBag, 
  Settings,
  Menu, 
  X, 
  LogOut,
  CircleUser
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/users', icon: <Users size={20} />, label: 'Usuarios' },
    { path: '/activities', icon: <Activity size={20} />, label: 'Actividades' },
    { path: '/streaks', icon: <Flame size={20} />, label: 'Rachas' },
    { path: '/store', icon: <ShoppingBag size={20} />, label: 'Tienda' },
    { path: '/settings', icon: <Settings size={20} />, label: 'Configuración' },
  ];

  const NavItem = ({ path, icon, label }: { path: string; icon: JSX.Element; label: string }) => {
    const isActive = location.pathname === path || 
                      (path !== '/' && location.pathname.startsWith(path));
    
    return (
      <NavLink 
        to={path}
        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
          isActive 
            ? 'bg-blue-600 text-white' 
            : 'text-gray-700 hover:bg-blue-50'
        }`}
        onClick={() => setSidebarOpen(false)}
      >
        <span className={isActive ? 'text-white' : 'text-blue-600'}>
          {icon}
        </span>
        <span className="font-medium">{label}</span>
      </NavLink>
    );
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 w-64 bg-white shadow-lg z-30 
                   transform transition-transform duration-300 ease-in-out
                   ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center space-x-2">
              <CircleUser className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-blue-600">Vitalika</span>
            </div>
            <button 
              className="lg:hidden text-gray-500 hover:text-gray-700" 
              onClick={() => setSidebarOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-grow px-4 py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <NavItem key={item.path} {...item} />
            ))}
          </nav>
          
          {/* User info and logout */}
          <div className="px-4 py-4 border-t">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  {user?.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{user?.name || 'Admin User'}</p>
                  <p className="text-xs text-gray-500">{user?.email || 'admin@vitalika.app'}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-pink-600 rounded-full hover:bg-pink-50 transition-colors"
                title="Cerrar sesión"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <button 
              className="lg:hidden text-gray-500 hover:text-gray-700"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="text-lg font-medium text-gray-800 lg:block hidden">
              {navItems.find(item => 
                location.pathname === item.path || 
                (item.path !== '/' && location.pathname.startsWith(item.path))
              )?.label || 'Dashboard'}
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Placeholder for additional header items like notifications */}
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-blue-50/50 to-pink-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;