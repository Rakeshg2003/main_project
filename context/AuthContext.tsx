import React, { createContext, useState, useEffect, ReactNode } from 'react';

// Extended user type with order history
interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  orderHistory?: OrderHistoryItem[];
}

interface OrderHistoryItem {
  id: string;
  date: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'completed' | 'processing' | 'cancelled';
}

// Extended auth context type
interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: { displayName?: string; email?: string; }) => Promise<void>;
}

// Create context with default values
export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  updateProfile: async () => {},
});

// Mock order history data
const mockOrderHistory: OrderHistoryItem[] = [
  {
    id: '1',
    date: '2024-03-15T10:30:00Z',
    items: [
      { id: 'coffee1', name: 'Espresso', quantity: 2, price: 2.99 },
      { id: 'pastry1', name: 'Chocolate Croissant', quantity: 1, price: 3.75 }
    ],
    total: 9.73,
    status: 'completed'
  },
  {
    id: '2',
    date: '2024-03-14T15:45:00Z',
    items: [
      { id: 'coffee3', name: 'Iced Caramel Macchiato', quantity: 1, price: 5.25 },
      { id: 'tea2', name: 'Chai Latte', quantity: 1, price: 4.25 }
    ],
    total: 9.50,
    status: 'completed'
  },
  // Add more mock orders as needed
];

// Provider component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock authentication functions
  const signIn = async (email: string, password: string) => {
    setLoading(true);
    
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const mockUser: User = {
            uid: '123456789',
            email: email,
            displayName: email === 'demo@sipsense.com' ? 'Demo User' : email.split('@')[0],
            photoURL: null,
            orderHistory: mockOrderHistory
          };
          setUser(mockUser);
          setLoading(false);
          resolve();
        } else {
          setLoading(false);
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const signUp = async (email: string, password: string, name: string) => {
    setLoading(true);
    
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (email && password && name) {
          const mockUser: User = {
            uid: Math.random().toString(36).substr(2, 9),
            email: email,
            displayName: name,
            photoURL: null,
            orderHistory: []
          };
          setUser(mockUser);
          setLoading(false);
          resolve();
        } else {
          setLoading(false);
          reject(new Error('Missing required fields'));
        }
      }, 1000);
    });
  };

  const updateProfile = async (data: { displayName?: string; email?: string; }) => {
    setLoading(true);
    
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (user) {
          const updatedUser = {
            ...user,
            ...data
          };
          setUser(updatedUser);
          setLoading(false);
          resolve();
        } else {
          setLoading(false);
          reject(new Error('No user logged in'));
        }
      }, 500);
    });
  };

  const signOut = async () => {
    setLoading(true);
    
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(null);
        setLoading(false);
        resolve();
      }, 500);
    });
  };

  // Check if user is logged in on mount
  useEffect(() => {
    const checkLoggedIn = async () => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    };

    checkLoggedIn();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};