import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminContextType {
  isLoggedIn: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType>({
  isLoggedIn: false,
  token: null,
  login: () => {},
  logout: () => {},
});

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem('tss_admin_token'));

  const login = (t: string) => {
    setToken(t);
    sessionStorage.setItem('tss_admin_token', t);
  };

  const logout = () => {
    setToken(null);
    sessionStorage.removeItem('tss_admin_token');
  };

  return (
    <AdminContext.Provider value={{ isLoggedIn: !!token, token, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);
