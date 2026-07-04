import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('astra_token'));
  const [name, setName] = useState(localStorage.getItem('astra_name') || '');

  const login = (newToken, userName) => {
    localStorage.setItem('astra_token', newToken);
    if (userName) localStorage.setItem('astra_name', userName);
    setToken(newToken);
    if (userName) setName(userName);
  };

  const logout = () => {
    localStorage.removeItem('astra_token');
    localStorage.removeItem('astra_name');
    setToken(null);
    setName('');
  };

  return (
    <AuthContext.Provider value={{ token, name, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
