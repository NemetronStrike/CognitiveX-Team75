import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  language: 'en' | 'hi' | 'te';
  setLanguage: (language: 'en' | 'hi' | 'te') => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<'en' | 'hi' | 'te'>('en');

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('coinwise-user');
    const savedLanguage = localStorage.getItem('coinwise-language') as 'en' | 'hi' | 'te';
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save user data to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('coinwise-user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('coinwise-language', language);
  }, [language]);

  return (
    <UserContext.Provider value={{ user, setUser, language, setLanguage }}>
      {children}
    </UserContext.Provider>
  );
};