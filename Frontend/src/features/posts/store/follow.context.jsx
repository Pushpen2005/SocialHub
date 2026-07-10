import React, { createContext, useState, useCallback } from 'react';
import * as followService from '../services/follow.service';

/**
 * State Layer - Follow Context
 * Responsibility: Manages in-memory state for user suggestions and loaded profile statistics.
 */
export const FollowContext = createContext();

export function FollowProvider({ children }) {
  const [suggestions, setSuggestions] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getSuggestionsList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await followService.fetchSuggestions();
      setSuggestions(data.users || []);
    } catch (err) {
      setError(err.message || 'Failed to load suggestions');
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserProfileData = useCallback(async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const data = await followService.fetchUserProfile(userId);
      setProfile(data.profile || null);
      return data.profile;
    } catch (err) {
      setError(err.message || 'Failed to load profile');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFollowStatus = useCallback(async (userId, currentlyFollowing) => {
    // Optimistic state updates
    setSuggestions((prev) =>
      prev.map((user) =>
        user._id === userId ? { ...user, isFollowing: !currentlyFollowing } : user
      )
    );

    setProfile((prev) => {
      if (prev && prev._id === userId) {
        return {
          ...prev,
          isFollowing: !currentlyFollowing,
          followersCount: currentlyFollowing
            ? Math.max(0, prev.followersCount - 1)
            : prev.followersCount + 1,
        };
      }
      return prev;
    });

    try {
      if (currentlyFollowing) {
        await followService.unfollowUser(userId);
      } else {
        await followService.followUser(userId);
      }
    } catch (err) {
      // Revert states on error
      setSuggestions((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, isFollowing: currentlyFollowing } : user
        )
      );

      setProfile((prev) => {
        if (prev && prev._id === userId) {
          return {
            ...prev,
            isFollowing: currentlyFollowing,
            followersCount: currentlyFollowing
              ? prev.followersCount + 1
              : Math.max(0, prev.followersCount - 1),
          };
        }
        return prev;
      });

      throw err;
    }
  }, []);

  const clearProfile = useCallback(() => {
    setProfile(null);
  }, []);

  return (
    <FollowContext.Provider
      value={{
        suggestions,
        profile,
        loading,
        error,
        getSuggestionsList,
        getUserProfileData,
        toggleFollowStatus,
        clearProfile,
      }}
    >
      {children}
    </FollowContext.Provider>
  );
}
