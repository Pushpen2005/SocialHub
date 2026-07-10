/**
 * API Layer - post.service.js
 * Responsibility: Talks to the backend via HTTP for post-related operations.
 * This is pure JavaScript and does not import React or handle state/navigation.
 */

const BASE_URL = '/api';

async function handleResponse(response) {
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const errorMsg = data?.message || response.statusText || 'An error occurred';
    throw new Error(errorMsg);
  }

  return data;
}

export const postService = {
  /**
   * Fetches all posts for the global feed
   */
  async getAllPosts() {
    const response = await fetch(`${BASE_URL}/posts/allpost`, {
      method: 'GET',
    });
    return handleResponse(response);
  },

  async getUserPosts(accessToken, userId) {
    const url = userId
      ? `${BASE_URL}/posts/allpostofuser?userId=${userId}`
      : `${BASE_URL}/posts/allpostofuser`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    return handleResponse(response);
  },

  /**
   * Creates a new post with an image file and caption
   */
  async createPost(imageFile, caption, accessToken) {
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('caption', caption);

    const response = await fetch(`${BASE_URL}/posts/create-post`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
      body: formData,
    });
    return handleResponse(response);
  },

  /**
   * Likes a specific post
   */
  async likePost(postId, accessToken) {
    const response = await fetch(`${BASE_URL}/like/${postId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    return handleResponse(response);
  },

  /**
   * Unlikes a specific post
   */
  async unlikePost(postId, accessToken) {
    const response = await fetch(`${BASE_URL}/unlike/${postId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    return handleResponse(response);
  },

  /**
   * Fetches the like status/count for a specific post
   */
  async getLikes(postId, accessToken) {
    const response = await fetch(`${BASE_URL}/like/${postId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    return handleResponse(response);
  }
};
