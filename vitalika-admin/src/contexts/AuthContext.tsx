import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { authService } from '../services/auth';
import { userService } from '../services/users';
import { toast } from 'react-hot-toast';

interface User {
  id: string;
  name: string;
  email: string;
  country?: string;
  city?: string;
  comuna?: string | null;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const fetchUserData = async () => {
    try {
      const userData = await userService.getCurrentUser();
      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem('token');
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      
      // If user is on login page and has a token, clear it without making API call
      if (token && location.pathname === '/login') {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setUser(null);
      } else if (token) {
        await fetchUserData();
      }
      
      setLoading(false);
    };

    initializeAuth();
  }, [location.pathname]);

  const login = async (username: string, password: string) => {
    localStorage.removeItem('token'); // Clear any existing token before login
    
    try {
      const response = await authService.login(username, password);
      localStorage.setItem('token', response.access_token);
      
      await fetchUserData();
      toast.success('Inicio de sesión exitoso');
    } catch (error: any) {
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setUser(null);
      
      const errorMessage = error.response?.data?.detail || 'Credenciales inválidas';
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  const refreshUser = async () => {
    await fetchUserData();
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};