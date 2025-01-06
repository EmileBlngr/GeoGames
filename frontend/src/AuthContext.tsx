import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useMemo
} from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './store/store';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const reduxToken = useSelector(
    (state: RootState) => state.authentification.token
  );

  useEffect(() => {
    if (reduxToken) {
      setToken(reduxToken);
      setIsAuthenticated(true);
      localStorage.setItem('authToken', reduxToken);
    } else {
      setToken(null);
      setIsAuthenticated(false);
      localStorage.removeItem('authToken');
    }
  }, [reduxToken]);

  const logout = () => {
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('authToken');
  };

  const contextValue = useMemo(
    () => ({ isAuthenticated, token, logout }),
    [isAuthenticated, token, logout]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
