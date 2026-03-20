import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface LocalUser {
  id: string;
  username: string;
  email?: string;
  displayName?: string;
  role?: string;
  avatarUrl?: string | null;
}

interface LocalAuthContextType {
  user: LocalUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const LocalAuthContext = createContext<LocalAuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

export const useLocalAuth = () => useContext(LocalAuthContext);

export function LocalAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('cara_token');
      
      if (!token) {
        console.log('LocalAuth: No token found');
        setUser(null);
        setLoading(false);
        return;
      }

      console.log('LocalAuth: Fetching user with token...');
      const response = await fetch('/api/auth/user', { 
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
      });
      
      console.log('LocalAuth: Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('LocalAuth: User data received:', data);
        setUser(data);
        // Keep user in localStorage for instant UI
        localStorage.setItem('cara_user', JSON.stringify(data));
      } else {
        // Token invalid or expired
        console.log('LocalAuth: Token invalid (401)');
        setUser(null);
        localStorage.removeItem('cara_token');
        localStorage.removeItem('cara_user');
      }
    } catch (error) {
      console.error('LocalAuth: Fetch error:', error);
      setUser(null);
      localStorage.removeItem('cara_token');
      localStorage.removeItem('cara_user');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Try to load from localStorage first for instant UI
    const cachedUser = localStorage.getItem('cara_user');
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser));
      } catch (e) {
        console.error('Failed to parse cached user:', e);
      }
    }
    
    // Then fetch from server to verify token
    fetchUser();
  }, []);

  const login = async (username: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Login failed');
    }

    const data = await response.json();
    
    // Save token and user data
    localStorage.setItem('cara_token', data.token);
    localStorage.setItem('cara_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { 
      method: 'POST',
      credentials: 'include',
    });
    
    // Clear token and user data
    localStorage.removeItem('cara_token');
    localStorage.removeItem('cara_user');
    setUser(null);
  };

  const refreshUser = async () => {
    await fetchUser();
  };

  return (
    <LocalAuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </LocalAuthContext.Provider>
  );
}
