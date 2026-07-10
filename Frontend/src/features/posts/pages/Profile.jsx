import React, { useEffect } from 'react';
import { useAuth } from '../../auth/hooks/useAuth';
import { usePosts } from '../hooks/usePosts';
import { useFollow } from '../hooks/useFollow';

/**
 * UI Layer - Profile.jsx
 * Responsibility: Renders a user's profile info (Stats: posts, followers, following)
 * and a grid of their uploaded posts. Supports viewing both self and other users.
 */
export function Profile({ userId, onViewProfile }) {
  const { user: currentUser } = useAuth();
  const { userPosts, loading: postsLoading, fetchUserPosts } = usePosts();
  const { profile, loading: followLoading, getUserProfileData, toggleFollowStatus, clearProfile } = useFollow();

  const activeUserId = userId || 'me';

  useEffect(() => {
    // Load profile statistics
    getUserProfileData(activeUserId);
    // Load posts for the target profile
    fetchUserPosts(userId);

    return () => {
      clearProfile();
    };
  }, [activeUserId, userId, getUserProfileData, fetchUserPosts, clearProfile]);

  const handleFollowToggle = async () => {
    if (!profile) return;
    try {
      await toggleFollowStatus(profile._id, profile.isFollowing);
    } catch (err) {
      alert(err.message || 'Action failed');
    }
  };

  const isMe = profile ? profile.isMe : (activeUserId === 'me' || (currentUser && currentUser.id === userId));

  const isLoading = postsLoading || followLoading;

  return (
    <div className="w-full flex flex-col items-center py-md px-margin-mobile">
      <main className="w-full max-w-[640px]">
        {/* Back navigation header if viewing another user */}
        {userId && onViewProfile && (
          <div className="w-full flex items-center mb-md pl-xs">
            <button
              onClick={() => onViewProfile(null)}
              className="flex items-center gap-xs text-on-surface-variant hover:text-white transition-colors text-xs font-semibold focus:outline-none"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>Back to my profile</span>
            </button>
          </div>
        )}

        {/* User Account Info Header */}
        <div className="glass-card rounded-xl p-lg mb-lg flex flex-col md:flex-row items-center gap-lg text-center md:text-left relative overflow-hidden">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-primary via-tertiary to-secondary shrink-0">
            <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center text-white overflow-hidden">
              <span className="material-symbols-outlined text-[36px] text-primary">person</span>
            </div>
          </div>

          <div className="flex flex-col gap-sm flex-grow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-sm">
              <h2 className="text-xl font-bold text-white font-sans">
                @{profile?.username || (isMe ? currentUser?.username : 'user')}
              </h2>

              {/* Follow Button / Self Indicator */}
              {!isMe && profile && (
                <button
                  onClick={handleFollowToggle}
                  className={`px-md py-xs rounded-lg font-bold text-xs transition-all active:scale-[0.97] focus:outline-none ${
                    profile.isFollowing
                      ? 'bg-white/5 hover:bg-white/15 border border-white/10 text-white'
                      : 'socialhub-gradient-bg text-white shadow-lg'
                  }`}
                >
                  {profile.isFollowing ? 'Following' : 'Follow'}
                </button>
              )}

              {isMe && (
                <span className="text-[10px] uppercase font-bold px-sm py-[2px] rounded border border-white/10 bg-white/5 text-on-surface-variant w-fit self-center md:self-auto">
                  Owner
                </span>
              )}
            </div>

            <p className="text-sm text-on-surface-variant font-medium">
              {profile?.email || (isMe ? currentUser?.email : '')}
            </p>

            {/* Profile Statistics */}
            <div className="flex items-center gap-lg mt-sm justify-center md:justify-start">
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-extrabold text-white">
                  {profile ? profile.postsCount : userPosts.length}
                </span>
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  posts
                </span>
              </div>
              <div className="w-px h-6 bg-white/10"></div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-extrabold text-white">
                  {profile ? profile.followersCount : 0}
                </span>
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  followers
                </span>
              </div>
              <div className="w-px h-6 bg-white/10"></div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-extrabold text-white">
                  {profile ? profile.followingCount : 0}
                </span>
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">
                  following
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* User Posts Gallery Section */}
        <h3 className="text-sm font-semibold text-on-surface-variant uppercase text-left mb-sm tracking-wide pl-xs">
          {isMe ? 'My Posts' : 'Posts Gallery'}
        </h3>

        {isLoading && userPosts.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mb-md"></div>
            <span className="text-sm font-semibold text-on-surface-variant">Loading gallery...</span>
          </div>
        ) : userPosts.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-12 border border-dashed border-white/20 rounded-xl bg-white/5 text-center px-md">
            <span className="material-symbols-outlined text-[48px] text-on-surface-variant mb-sm">photo_camera</span>
            <p className="text-sm text-on-surface-variant">
              {isMe ? "You haven't uploaded any posts yet." : "This user hasn't posted anything yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-sm md:gap-md">
            {userPosts.map((post) => (
              <div
                key={post._id}
                className="relative aspect-square bg-surface-container-lowest rounded-lg overflow-hidden group cursor-pointer border border-white/5 hover:border-primary/40 transition-all duration-300"
              >
                {post.imageUrl ? (
                  <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-[24px]">image</span>
                  </div>
                )}
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-300 p-xs text-center">
                  <span className="text-xs font-bold line-clamp-2 mb-xs">"{post.caption}"</span>
                  <div className="flex items-center gap-xs text-[10px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-xs text-primary fill-current">favorite</span>
                    <span>View Post</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
