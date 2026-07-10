import { useContext, useState, useCallback } from 'react';
import { PostContext } from '../store/post.context';
import { postService } from '../services/post.service';
import { useAuth } from '../../auth/hooks/useAuth';

/**
 * Hooks Layer - usePosts.js
 * Responsibility: Coordinates posts actions: fetching the feed, retrieving user posts,
 * uploading a new post, fetching like count/status, and toggling likes.
 */
export function usePosts() {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostProvider');
  }

  const { accessToken, user } = useAuth();
  const {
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
  } = context;

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState(null);

  /**
   * Fetches the global post feed
   */
  const fetchFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await postService.getAllPosts();
      // data: { message, posts }
      setPosts(data.posts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch feed');
    } finally {
      setLoading(false);
    }
  }, [setPosts, setLoading, setError]);

  const fetchUserPosts = useCallback(async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await postService.getUserPosts(accessToken, userId);
      // Backend returns posts in 'post' array parameter
      setUserPosts(data.post || []);
    } catch (err) {
      if (err instanceof Error && err.message.includes('Post not found')) {
        setUserPosts([]);
      } else {
        setError(err instanceof Error ? err.message : 'Failed to fetch user posts');
      }
    } finally {
      setLoading(false);
    }
  }, [accessToken, setUserPosts, setLoading, setError]);

  /**
   * Uploads a new post with image and caption
   */
  const uploadPost = useCallback(async (imageFile, caption) => {
    setActionLoading(true);
    setActionError(null);
    try {
      const data = await postService.createPost(imageFile, caption, accessToken);
      // Pre-populate user info on the newly created post so it displays correctly in UI
      const enrichedPost = {
        ...data.post,
        user: {
          _id: user.id || user._id,
          username: user.username,
          email: user.email
        }
      };
      addPost(enrichedPost);
      return enrichedPost;
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to upload post');
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, [accessToken, user, addPost]);

  /**
   * Toggles the like state on a post
   */
  const toggleLike = useCallback(async (postId, isLiked) => {
    try {
      if (isLiked) {
        await postService.unlikePost(postId, accessToken);
      } else {
        await postService.likePost(postId, accessToken);
      }
    } catch (err) {
      console.error('Failed to toggle like:', err);
      throw err;
    }
  }, [accessToken]);

  /**
   * Fetches likes count and liked status for a post
   */
  const fetchLikes = useCallback(async (postId) => {
    try {
      const data = await postService.getLikes(postId, accessToken);
      return data; // returns { likeCount, isLiked }
    } catch (err) {
      console.error(`Failed to fetch likes for post ${postId}:`, err);
      return { likeCount: 0, isLiked: false };
    }
  }, [accessToken]);

  return {
    posts,
    userPosts,
    loading,
    error,
    actionLoading,
    actionError,
    fetchFeed,
    fetchUserPosts,
    uploadPost,
    toggleLike,
    fetchLikes
  };
}
