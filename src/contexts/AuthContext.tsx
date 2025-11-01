import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'user' | 'admin' | 'partner';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  partnerId?: string; // For partners
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: UserRole) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const storedUser = localStorage.getItem('authUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string, role: UserRole = 'user') => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock user data based on role
    let mockUser: User;

    if (role === 'admin') {
      mockUser = {
        id: 'admin-1',
        email: email,
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
        phone: '+1 (555) 123-4567',
      };
    } else if (role === 'partner') {
      mockUser = {
        id: 'partner-1',
        email: email,
        firstName: 'Partner',
        lastName: 'Business',
        role: 'partner',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Partner',
        phone: '+1 (555) 987-6543',
        partnerId: 'PARTNER-' + Math.floor(Math.random() * 10000),
      };
    } else {
      mockUser = {
        id: 'user-1',
        email: email,
        firstName: 'John',
        lastName: 'Doe',
        role: 'user',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
        phone: '+1 (555) 456-7890',
      };
    }

    setUser(mockUser);
    localStorage.setItem('authUser', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  const switchRole = (role: UserRole) => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem('authUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
