import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types/product';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'admin' | 'customer') => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('vapevault-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string, password: string, role: 'admin' | 'customer'): boolean => {
    // Simulate user authentication
    const users = JSON.parse(localStorage.getItem('vapevault-users') || '[]');
    const foundUser = users.find((u: User & { password: string }) => 
      u.email === email && u.password === password && u.role === role
    );

    if (foundUser) {
      const userWithoutPassword = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role
      };
      
      setUser(userWithoutPassword);
      localStorage.setItem('vapevault-user', JSON.stringify(userWithoutPassword));
      
      toast.success(`Welcome back, ${foundUser.name}!`);
      console.log(`Simulated welcome email sent to: ${foundUser.email}`);
      
      return true;
    }

    // Default admin credentials
    if (email === 'admin@vapevault.com' && password === 'admin123' && role === 'admin') {
      const adminUser = {
        id: 'admin-1',
        name: 'Admin',
        email: 'admin@vapevault.com',
        role: 'admin' as const
      };
      
      setUser(adminUser);
      localStorage.setItem('vapevault-user', JSON.stringify(adminUser));
      toast.success('Welcome back, Admin!');
      return true;
    }

    toast.error('Invalid credentials');
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem('vapevault-users') || '[]');
    
    if (users.find((u: User) => u.email === email)) {
      toast.error('Email already exists');
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'customer' as const
    };

    users.push(newUser);
    localStorage.setItem('vapevault-users', JSON.stringify(users));

    const userWithoutPassword = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    };

    setUser(userWithoutPassword);
    localStorage.setItem('vapevault-user', JSON.stringify(userWithoutPassword));
    
    toast.success(`Welcome to Vape Vault, ${name}!`);
    console.log(`Simulated welcome email sent to: ${email}`);
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vapevault-user');
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};