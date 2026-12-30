import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

export interface User {
  id: string;
  email: string;
  name: string;
}

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('authToken');
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) as User : null;
};

export const login = (token: string, user: User): void => {
  localStorage.setItem('authToken', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const logout = async (): Promise<void> => {
  try {
    // Optional: Call backend logout
    const token = localStorage.getItem('authToken');
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error('Logout API error:', error);
  } finally {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        setUser(JSON.parse(userStr) as User);
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast({
      title: 'Logged out successfully',
      description: 'You have been signed out.',
    });
    navigate('/', { replace: true });
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout: handleLogout,
  };
};

