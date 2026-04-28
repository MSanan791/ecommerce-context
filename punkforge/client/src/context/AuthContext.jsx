import { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  


  useEffect(() => {
    // Check if user is already logged in on mount
    const savedUser = localStorage.getItem('punkforge_user');
    const token = localStorage.getItem('punkforge_token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    console.log("Saving token to storage:", token)
    localStorage.setItem('punkforge_token', token);
    setIsAuthenticated(true);
    localStorage.setItem('punkforge_user', JSON.stringify(userData));
    setUser(userData);
    
  };

  const logout = () => {
    console.log("Initiating logout sequence...")
    localStorage.removeItem('punkforge_token');
    localStorage.removeItem('punkforge_user');
    setIsAuthenticated(false);
    setUser(null);
    // navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);