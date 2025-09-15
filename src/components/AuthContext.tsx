import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  displayName: string;
  username: string;
  email: string;
  avatar?: string;
  joinedAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (userData: {
    displayName: string;
    username: string;
    email: string;
    password: string;
  }) => Promise<boolean>;
  signOut: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

// Mock users database - in real app this would be handled by backend
const mockUsers: User[] = [
  {
    id: '1',
    displayName: 'John Doe',
    username: 'john25',
    email: 'john@example.com',
    joinedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    displayName: 'Sarah Wilson',
    username: 'sarah_w',
    email: 'sarah@example.com',
    joinedAt: '2024-02-10T14:20:00Z'
  },
  {
    id: '3',
    displayName: 'Mike Chen',
    username: 'miketech',
    email: 'mike@example.com',
    joinedAt: '2024-03-05T09:15:00Z'
  }
];

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('radheycraft_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse saved user data:', error);
        localStorage.removeItem('radheycraft_user');
      }
    }
    setIsLoading(false);
  }, []);

  // Save user to localStorage whenever user state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('radheycraft_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('radheycraft_user');
    }
  }, [user]);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find user in mock database
    const foundUser = mockUsers.find(u => u.email === email);
    
    if (foundUser && password.length > 0) {
      setUser(foundUser);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const signUp = async (userData: {
    displayName: string;
    username: string;
    email: string;
    password: string;
  }): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => 
      u.email === userData.email || u.username === userData.username
    );
    
    if (existingUser) {
      setIsLoading(false);
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      displayName: userData.displayName,
      username: userData.username,
      email: userData.email,
      joinedAt: new Date().toISOString()
    };
    
    // Add to mock database
    mockUsers.push(newUser);
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const signOut = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Helper function to get all registered users (for admin)
export function getAllUsers(): User[] {
  return [...mockUsers];
}