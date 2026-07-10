import React, { useEffect } from 'react';
import { usePosts } from '../hooks/usePosts';
import { PostCard } from '../components/PostCard';

/**
 * UI Layer - Feed.jsx
 * Responsibility: Displays the main scrollable timeline of photos/videos.
 */
export function Feed({ onNavigateToCreate, onViewProfile }) {
  const { posts, loading, error, fetchFeed } = usePosts();

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  if (loading && posts.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mb-md"></div>
        <span className="text-sm font-semibold text-on-surface-variant">Loading timeline...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-md text-center">
        <span className="material-symbols-outlined text-[48px] text-error mb-sm">error</span>
        <h3 className="text-lg font-bold text-white mb-xs">Failed to load feed</h3>
        <p className="text-sm text-on-surface-variant mb-md max-w-[280px]">{error}</p>
        <button
          className="px-md py-sm bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-semibold rounded-md transition-colors"
          onClick={fetchFeed}
        >
          Try again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-md text-center">
        <span className="material-symbols-outlined text-[64px] text-on-surface-variant mb-md">photo_library</span>
        <h3 className="text-xl font-bold text-white mb-xs">Welcome to SocialHub</h3>
        <p className="text-sm text-on-surface-variant mb-lg max-w-[320px]">
          No posts have been shared yet. Be the first to share a moment with the world!
        </p>
        <button
          className="socialhub-gradient-bg text-white px-lg py-sm font-semibold text-xs rounded-md transition-all active:scale-[0.98]"
          onClick={onNavigateToCreate}
        >
          Create first post
        </button>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center py-md px-margin-mobile">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} onViewProfile={onViewProfile} />
      ))}
    </div>
  );
}
