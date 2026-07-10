import React, { createContext, useState, useMemo, useCallback } from 'react';

/**
 * State Layer - auth.context.jsx
 * Responsibility: Stores in-memory auth state (user, tokens, authentication status).
 * It does NOT perform API calls or navigation. It only holds and manages state values.
 */

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // Derived state
  const isAuthenticated = useMemo(() => !!user && !!accessToken, [user, accessToken]);

  const setAuth = useCallback((userData, token) => {
    setUser(userData);
    setAccessToken(token);
  }, []);

  const clearAuth = useCallback(() => {
    setUser(null);
    setAccessToken(null);
  }, []);


  const value = useMemo(() => ({
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    setAuth,
    clearAuth,
    setIsInitializing
  }), [user, accessToken, isAuthenticated, isInitializing]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
