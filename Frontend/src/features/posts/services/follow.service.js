// src/features/posts/services/follow.service.js

/**
 * API Layer - Follow Service
 * Provides functions to follow, unfollow, fetch suggestions, and get profile metrics.
 */
export const followUser = async (userId) => {
  const token = localStorage.getItem('accessToken');
  const response = await fetch(`/api/follow/follow/${userId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Failed to follow user");
  }
  return response.json();
};

export const unfollowUser = async (userId) => {
  const token = localStorage.getItem('accessToken');
  const response = await fetch(`/api/follow/unfollow/${userId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Failed to unfollow user");
  }
  return response.json();
};

export const fetchSuggestions = async () => {
  const token = localStorage.getItem('accessToken');
  const response = await fetch(`/api/follow/suggestions`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Failed to fetch suggestions");
  }
  return response.json();
};

export const fetchUserProfile = async (userId) => {
  const token = localStorage.getItem('accessToken');
  const response = await fetch(`/api/follow/profile/${userId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Failed to fetch user profile");
  }
  return response.json();
};
