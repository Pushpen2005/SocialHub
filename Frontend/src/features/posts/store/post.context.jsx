import React, { createContext, useState, useMemo, useCallback } from 'react';

/**
 * State Layer - post.context.jsx
 * Responsibility: Stores in-memory posts (feed posts and user-specific posts).
 * This layer does NOT talk to APIs or handle navigation.
 */

export const PostContext = createContext(null);

export function PostProvider({ children }) {
  const [posts, setPostsState] = useState([]);
  const [userPosts, setUserPostsState] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const setPosts = useCallback((newPosts) => {
    setPostsState(newPosts);
  }, []);

  const setUserPosts = useCallback((newPosts) => {
    setUserPostsState(newPosts);
  }, []);

  const addPost = useCallback((newPost) => {
    // Prepends new post to feed
    setPostsState((prev) => [newPost, ...prev]);
    // Prepends to user posts
    setUserPostsState((prev) => [newPost, ...prev]);
  }, []);

  const updatePostInState = useCallback((updatedPost) => {
    setPostsState((prev) =>
      prev.map((post) => (post._id === updatedPost._id ? { ...post, ...updatedPost } : post))
    );
    setUserPostsState((prev) =>
      prev.map((post) => (post._id === updatedPost._id ? { ...post, ...updatedPost } : post))
    );
  }, []);

  const value = useMemo(() => ({
    posts,
    userPosts,
    loading,
    error,
    setPosts,
    setUserPosts,
    addPost,
    updatePostInState,
    setLoading,
    setError
  }), [posts, userPosts, loading, error, setPosts, setUserPosts, addPost, updatePostInState]);

  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  );
}
