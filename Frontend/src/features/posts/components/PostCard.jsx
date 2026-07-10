import React, { useEffect, useState, useRef } from 'react';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../../auth/hooks/useAuth';
import { useFollow } from '../hooks/useFollow';

/**
 * UI Layer - PostCard.jsx
 * Responsibility: Displays an individual post.
 * Features: Double-click to like, inline follow/unfollow, and user profile navigation.
 */
export function PostCard({ post, onViewProfile }) {
  const { toggleLike, fetchLikes } = usePosts();
  const { user: currentUser } = useAuth();
  const { suggestions, toggleFollowStatus } = useFollow();
  
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const lastTap = useRef(0);

  // Fetch initial likes on mount
  useEffect(() => {
    let active = true;
    const loadLikes = async () => {
      const data = await fetchLikes(post._id);
      if (active) {
        setLikeCount(data.likeCount);
        setIsLiked(data.isLiked);
      }
    };
    loadLikes();
    return () => {
      active = false;
    };
  }, [post._id, fetchLikes]);

  // Determine if post belongs to current logged-in user
  const isSelf = currentUser && post.user && currentUser.username === post.user.username;

  // Determine if following this post's author
  const authorSuggestion = suggestions.find((s) => s._id === post.user?._id);
  const isFollowingUser = authorSuggestion ? authorSuggestion.isFollowing : false;

  const handleFollowToggle = async (e) => {
    e.stopPropagation();
    if (!post.user?._id) return;
    try {
      await toggleFollowStatus(post.user._id, isFollowingUser);
    } catch (err) {
      alert(err.message || 'Action failed');
    }
  };

  const handleLikeToggle = async () => {
    // Optimistic UI updates
    const nextIsLiked = !isLiked;
    setIsLiked(nextIsLiked);
    setLikeCount((prev) => (nextIsLiked ? prev + 1 : Math.max(0, prev - 1)));

    try {
      await toggleLike(post._id, isLiked);
    } catch (err) {
      // Revert if API fails
      setIsLiked(isLiked);
      setLikeCount((prev) => (isLiked ? prev + 1 : Math.max(0, prev - 1)));
    }
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (now - lastTap.current < DOUBLE_PRESS_DELAY) {
      if (!isLiked) {
        handleLikeToggle();
      }
      // Show animating heart overlay
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 800);
    }
    lastTap.current = now;
  };

  return (
    <div className="glass-card w-full max-w-[500px] rounded-xl overflow-hidden mb-lg flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-md border-b border-white/10">
        <div
          className="flex items-center gap-sm cursor-pointer group"
          onClick={() => onViewProfile && post.user?._id && onViewProfile(post.user._id)}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary via-tertiary to-secondary p-[2px] group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center text-white overflow-hidden">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
              @{post.user?.username || 'socialhub_user'}
            </span>
            <span className="text-[10px] text-on-surface-variant">SocialHub Member</span>
          </div>
        </div>

        {/* Inline Follow / Unfollow */}
        {!isSelf && post.user?._id && (
          <button
            onClick={handleFollowToggle}
            className={`text-xs font-extrabold transition-colors px-sm py-xs rounded hover:bg-white/5 focus:outline-none ${
              isFollowingUser
                ? 'text-on-surface-variant hover:text-white'
                : 'text-primary hover:text-secondary'
            }`}
          >
            {isFollowingUser ? 'Following' : 'Follow'}
          </button>
        )}
      </div>

      {/* Image / Content Container */}
      <div
        className="relative w-full aspect-square bg-surface-container-lowest flex items-center justify-center cursor-pointer select-none overflow-hidden"
        onClick={handleDoubleTap}
      >
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt="SocialHub Post"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center gap-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px]">image</span>
            <span className="text-xs">No media attached</span>
          </div>
        )}

        {/* Heart Overlay Animation */}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px] transition-all">
            <span className="material-symbols-outlined text-[96px] text-white animate-ping fill-current">
              favorite
            </span>
          </div>
        )}
      </div>

      {/* Interaction Icons */}
      <div className="p-md flex flex-col gap-sm">
        <div className="flex items-center gap-md">
          <button
            className={`transition-transform duration-200 active:scale-125 focus:outline-none flex items-center justify-center`}
            onClick={handleLikeToggle}
          >
            <span
              className="material-symbols-outlined text-[26px] select-none"
              style={{
                fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0",
                color: isLiked ? '#ff4c83' : '#e5e2e1',
              }}
            >
              favorite
            </span>
          </button>
          <button className="text-on-surface hover:text-primary transition-colors focus:outline-none flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">chat_bubble</span>
          </button>
          <button className="text-on-surface hover:text-primary transition-colors focus:outline-none flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">send</span>
          </button>
        </div>

        {/* Likes Count */}
        <span className="text-xs font-semibold text-white">
          {likeCount} {likeCount === 1 ? 'like' : 'likes'}
        </span>

        {/* Caption */}
        <div className="text-sm text-on-surface leading-relaxed text-left">
          <span className="font-semibold text-white mr-xs">@{post.user?.username || 'user'}</span>
          {post.caption}
        </div>

        {/* Date / Timestamp */}
        <span className="text-[10px] text-on-surface-variant uppercase text-left">
          {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Just now'}
        </span>
      </div>
    </div>
  );
}
