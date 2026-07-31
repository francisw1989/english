import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api';
import { useAuth } from './auth';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const { token } = useAuth();
  const [themes, setThemes] = useState([]);
  const [activeTheme, setActiveTheme] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!token) {
      setThemes([]);
      setActiveTheme(null);
      return;
    }
    setLoading(true);
    try {
      const data = await api('/themes');
      setThemes(data.themes || []);
      setActiveTheme(data.activeTheme || null);
    } catch {
      // ignore; layout can still render
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const switchTheme = useCallback(
    async (code) => {
      const data = await api('/themes/active', {
        method: 'POST',
        body: JSON.stringify({ theme: code }),
      });
      setActiveTheme(data.activeTheme || null);
      await refresh();
      return data.activeTheme;
    },
    [refresh]
  );

  return (
    <ThemeContext.Provider
      value={{ themes, activeTheme, loading, switchTheme, refresh }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
