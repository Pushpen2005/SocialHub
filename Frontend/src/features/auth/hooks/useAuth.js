import { useContext, useState, useCallback } from 'react';
import { AuthContext } from '../store/auth.context';
import { authService } from '../services/auth.service';

/**
 * Hooks Layer - useAuth.js
 * Responsibility: Coordinates orchestration. Calls API services, updates Context state,
 * and maintains loading/error flags for the UI to consume.
 */

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const {
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    setAuth,
    clearAuth,
    setIsInitializing
  } = context;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Orchestrates the login flow
   */
  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(username, password);
      // Backend returns { user: { username, email }, accessToken }
      setAuth(data.user, data.accessToken);
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setAuth]);

  /**
   * Orchestrates the registration flow
   */
  const register = useCallback(async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.register(username, email, password);
      // Backend returns { user: { id, username, email }, accessToken }
      setAuth(data.user, data.accessToken);
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setAuth]);

  /**
   * Orchestrates the logout flow
   */
  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await authService.logout();
    } catch (err) {
      console.warn('Backend logout call failed, clearing local state anyway', err);
    } finally {
      clearAuth();
      setLoading(false);
    }
  }, [clearAuth]);

  /**
   * Checks for an existing session (attempts token refresh)
   */
  const checkSession = useCallback(async () => {
    setIsInitializing(true);
    try {
      const data = await authService.refreshToken();
      if (data?.accessToken) {
        // Retrieve profile details using new access token
        const profile = await authService.getMe(data.accessToken);
        setAuth(profile.user, data.accessToken);
      }
    } catch (err) {
      // Session doesn't exist or refresh token is expired/invalid
      clearAuth();
    } finally {
      setIsInitializing(false);
    }
  }, [setAuth, clearAuth, setIsInitializing]);

  return {
    user,
    accessToken,
    isAuthenticated,
    isInitializing,
    loading,
    error,
    login,
    register,
    logout,
    checkSession
  };
}
