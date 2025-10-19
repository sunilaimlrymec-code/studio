'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, users, getUserByEmail } from '@/lib/placeholder-data';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  signup: (username: string, email: string, pass: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        const foundUser = getUserByEmail(email);
        // We're not actually checking the password in this mock implementation
        if (foundUser) {
          setUser(foundUser);
          localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
          resolve();
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
    router.push('/login');
  };

  const signup = async (username: string, email: string, pass: string) => {
     return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        const existingUser = getUserByEmail(email);
        if (existingUser) {
            return reject(new Error('Email is already in use.'));
        }
        
        const newUser: User = {
            id: `user-${Date.now()}`,
            username,
            email,
            name: username,
            bio: "A new EchoSphere user!",
        };
        
        users.push(newUser); // Add to the local user list
        setUser(newUser);
        localStorage.setItem('loggedInUser', JSON.stringify(newUser));
        resolve();

      }, 500);
    });
  };

  const value = { user, isLoading, login, logout, signup };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
