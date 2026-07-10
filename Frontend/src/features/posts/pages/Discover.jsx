import React, { useEffect, useState } from 'react';
import { useFollow } from '../hooks/useFollow';

/**
 * UI Layer - Discover.jsx
 * Responsibility: Renders a list of registered users to discover, with search filter and follow/unfollow toggles.
 */
export function Discover({ onViewProfile }) {
  const { suggestions, loading, error, getSuggestionsList, toggleFollowStatus } = useFollow();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getSuggestionsList();
  }, [getSuggestionsList]);

  // Filter users by search query
  const filteredUsers = suggestions.filter((u) =>
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFollowToggle = async (userId, isFollowing) => {
    try {
      await toggleFollowStatus(userId, isFollowing);
    } catch (err) {
      alert(err.message || 'Action failed');
    }
  };

  return (
    <div className="w-full flex flex-col items-center py-md px-margin-mobile">
      <main className="w-full max-w-[640px]">
        {/* Header */}
        <div className="flex flex-col gap-sm mb-lg text-left pl-xs">
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-sans">
            Discover People
          </h2>
          <p className="text-sm text-on-surface-variant">
            Find and follow other SocialHub members to populate your timeline.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full mb-lg">
          <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant select-none text-[20px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search by username or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container border border-white/10 rounded-lg pl-[44px] pr-md py-sm text-sm text-white placeholder-on-surface-variant focus:outline-none focus:border-primary/50 transition-all font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Suggestion List */}
        {loading && suggestions.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mb-md"></div>
            <span className="text-sm font-semibold text-on-surface-variant">Loading suggestions...</span>
          </div>
        ) : error ? (
          <div className="w-full text-center py-10 border border-white/10 rounded-xl bg-white/5">
            <p className="text-error text-sm font-semibold">{error}</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-12 border border-dashed border-white/20 rounded-xl bg-white/5 text-center px-md">
            <span className="material-symbols-outlined text-[48px] text-on-surface-variant mb-sm">person_search</span>
            <p className="text-sm text-on-surface-variant font-medium">
              {searchQuery ? 'No matching users found.' : 'No other users registered yet.'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-sm">
            {filteredUsers.map((userItem) => (
              <div
                key={userItem._id}
                className="glass-card rounded-xl p-md flex items-center justify-between gap-md border border-white/5 hover:border-white/10 transition-all"
              >
                {/* User Info (Clickable to view Profile) */}
                <div
                  className="flex items-center gap-md cursor-pointer group flex-grow truncate"
                  onClick={() => onViewProfile(userItem._id)}
                >
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-primary via-tertiary to-secondary">
                    <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center text-white overflow-hidden">
                      <span className="material-symbols-outlined text-[20px] text-primary">person</span>
                    </div>
                  </div>

                  {/* Username/Email */}
                  <div className="flex flex-col items-start truncate">
                    <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                      @{userItem.username}
                    </span>
                    <span className="text-[11px] text-on-surface-variant truncate w-full">
                      {userItem.email}
                    </span>
                  </div>
                </div>

                {/* Follow/Unfollow Action Button */}
                <button
                  onClick={() => handleFollowToggle(userItem._id, userItem.isFollowing)}
                  className={`px-md py-xs rounded-lg font-semibold text-xs transition-all active:scale-[0.97] focus:outline-none shrink-0 ${
                    userItem.isFollowing
                      ? 'bg-white/5 hover:bg-white/15 border border-white/10 text-white'
                      : 'socialhub-gradient-bg text-white shadow-lg hover:shadow-primary-container/20 hover:scale-[1.02]'
                  }`}
                >
                  {userItem.isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
