import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import UserDetail from './pages/UserDetail';
import Snacks from './pages/Snacks';
import SnackDetail from './pages/SnackDetail';
import CreateSnack from './pages/CreateSnack';
import EditSnack from './pages/EditSnack';
import Streaks from './pages/Streaks';
import StreakDetail from './pages/StreakDetail';
import Store from './pages/Store';
import ProductDetail from './pages/ProductDetail';
import Settings from './pages/Settings';

// Auth Provider
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#fff',
              color: '#4771b7',
              fontSize: '14px',
              fontWeight: '500',
              padding: '16px',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
            },
            success: {
              iconTheme: {
                primary: '#66ca95',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#d46294',
                secondary: '#fff',
              },
            },
          }}
        />
        <Routes>
          <Route path="/" element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<UserDetail />} />
            <Route path="snacks" element={<Snacks />} />
            <Route path="snacks/new" element={<CreateSnack />} />
            <Route path="snacks/:id" element={<SnackDetail />} />
            <Route path="snacks/:id/edit" element={<EditSnack />} />
            <Route path="streaks" element={<Streaks />} />
            <Route path="streaks/:id" element={<StreakDetail />} />
            <Route path="store" element={<Store />} />
            <Route path="store/:id" element={<ProductDetail />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;