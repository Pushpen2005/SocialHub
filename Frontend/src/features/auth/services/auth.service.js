/**
 * API Layer - auth.service.js
 * Responsibility: Talks to the backend via HTTP, normalizes responses and errors.
 * This is pure JavaScript and does not import React or handle state/navigation.
 */

const BASE_URL = '/api/auth';

/**
 * Helper to normalize response parsing and handle HTTP errors
 */
async function handleResponse(response) {
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const errorMsg = data?.message || response.statusText || 'An error occurred';
    throw new Error(errorMsg);
  }

  return data;
}

export const authService = {
  /**
   * Logs in a user with username and password
   */
  async login(username, password) {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    return handleResponse(response);
  },

  /**
   * Registers a new user
   */
  async register(username, email, password) {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password }),
    });
    return handleResponse(response);
  },

  /**
   * Retrieves the current user's profile using the access token
   */
  async getMe(accessToken) {
    const response = await fetch(`${BASE_URL}/getme`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    return handleResponse(response);
  },

  /**
   * Refreshes the access token using the HTTP-only refresh token cookie
   */
  async refreshToken() {
    const response = await fetch(`${BASE_URL}/refresh-token`, {
      method: 'GET',
    });
    return handleResponse(response);
  },

  /**
   * Logs out the user and clears the session
   */
  async logout() {
    const response = await fetch(`${BASE_URL}/logout`, {
      method: 'GET',
    });
    return handleResponse(response);
  }
};
