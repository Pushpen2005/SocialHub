import { useContext } from 'react';
import { FollowContext } from '../store/follow.context';

/**
 * Hooks Layer - useFollow
 * Responsibility: Coordinates follow/unfollow and search list state changes for UI components.
 */
export function useFollow() {
  const context = useContext(FollowContext);
  if (!context) {
    throw new Error('useFollow must be used within a FollowProvider');
  }
  return context;
}
