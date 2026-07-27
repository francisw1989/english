import React, { createContext, useContext, useMemo, useState } from 'react';
import { api, clearSession, getStoredUser, getToken, setSession } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());
  const [token, setToken] = useState(getToken());

  const value = useMemo(
    () => ({
      user,
      token,
      isLoggedIn: Boolean(token),
      async login(username, password) {
        const data = await api('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ username, password }),
        });
        setSession(data.token, data.user);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      async register(username, password) {
        const data = await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ username, password }),
        });
        setSession(data.token, data.user);
        setToken(data.token);
        setUser(data.user);
        return data.user;
      },
      logout() {
        clearSession();
        setToken(null);
        setUser(null);
      },
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
