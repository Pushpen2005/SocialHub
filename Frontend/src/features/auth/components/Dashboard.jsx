import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Feed } from '../../posts/pages/Feed';
import { CreatePost } from '../../posts/pages/CreatePost';
import { Profile } from '../../posts/pages/Profile';
import { Discover } from '../../posts/pages/Discover';

/**
 * UI Layer - Dashboard.jsx
 * Responsibility: Functions as the main layout Shell (Sidebar navigation, bottom nav, tab manager).
 */
export function Dashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const [tab, setTab] = useState('feed'); // 'feed' | 'create' | 'discover' | 'profile'
  const [selectedProfileUserId, setSelectedProfileUserId] = useState(null);

  const handleProfileNav = () => {
    setSelectedProfileUserId(null); // Reset to view logged-in user profile
    setTab('profile');
  };

  return (
    <div className="min-h-screen w-full bg-background text-on-surface flex flex-col md:flex-row relative">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-container opacity-20 blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-secondary-container opacity-20 blur-[100px] pointer-events-none z-0"></div>

      {/* Sidebar Navigation - Desktop */}
      <aside className="hidden md:flex flex-col w-[240px] border-r border-white/10 glass-panel h-screen p-lg gap-lg z-20 fixed left-0 top-0 overflow-y-auto">
        <h1 className="text-2xl font-extrabold tracking-tight socialhub-gradient-text text-left font-sans mb-md pl-sm">
          SocialHub
        </h1>

        <nav className="flex flex-col gap-sm flex-grow">
          {/* Feed Tab */}
          <button
            className={`flex items-center gap-md px-md py-sm rounded-lg font-semibold text-sm transition-all focus:outline-none ${
              tab === 'feed'
                ? 'bg-white/10 text-primary border border-white/10'
                : 'text-on-surface-variant hover:text-white hover:bg-white/5'
            }`}
            onClick={() => setTab('feed')}
          >
            <span className="material-symbols-outlined text-[24px]">home</span>
            <span>Feed</span>
          </button>

          {/* Discover Tab */}
          <button
            className={`flex items-center gap-md px-md py-sm rounded-lg font-semibold text-sm transition-all focus:outline-none ${
              tab === 'discover'
                ? 'bg-white/10 text-primary border border-white/10'
                : 'text-on-surface-variant hover:text-white hover:bg-white/5'
            }`}
            onClick={() => setTab('discover')}
          >
            <span className="material-symbols-outlined text-[24px]">explore</span>
            <span>Discover</span>
          </button>

          {/* Create Post Tab */}
          <button
            className={`flex items-center gap-md px-md py-sm rounded-lg font-semibold text-sm transition-all focus:outline-none ${
              tab === 'create'
                ? 'bg-white/10 text-primary border border-white/10'
                : 'text-on-surface-variant hover:text-white hover:bg-white/5'
            }`}
            onClick={() => setTab('create')}
          >
            <span className="material-symbols-outlined text-[24px]">add_box</span>
            <span>Create Post</span>
          </button>

          {/* Profile Tab */}
          <button
            className={`flex items-center gap-md px-md py-sm rounded-lg font-semibold text-sm transition-all focus:outline-none ${
              tab === 'profile' && !selectedProfileUserId
                ? 'bg-white/10 text-primary border border-white/10'
                : 'text-on-surface-variant hover:text-white hover:bg-white/5'
            }`}
            onClick={handleProfileNav}
          >
            <span className="material-symbols-outlined text-[24px]">person</span>
            <span>Profile</span>
          </button>
        </nav>

        {/* User Account / Logout */}
        <div className="flex flex-col gap-md border-t border-white/10 pt-lg">
          <div
            className="flex items-center gap-sm px-sm cursor-pointer group"
            onClick={handleProfileNav}
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
            <div className="flex flex-col items-start truncate max-w-[140px]">
              <span className="text-xs font-bold text-white group-hover:text-primary transition-colors">
                @{user?.username}
              </span>
              <span className="text-[9px] text-on-surface-variant truncate">{user?.email}</span>
            </div>
          </div>
          <button
            className="w-full bg-white/5 hover:bg-white/15 border border-white/10 text-white font-bold text-xs rounded-lg py-sm transition-all active:scale-[0.98] focus:outline-none disabled:opacity-50"
            onClick={logout}
            disabled={authLoading}
          >
            {authLoading ? 'Logging out...' : 'Log out'}
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-grow z-10 pb-[64px] md:pb-0 md:pl-[240px] w-full flex flex-col items-center">
        {/* Mobile Header */}
        <header className="md:hidden w-full h-[56px] border-b border-white/10 glass-panel flex items-center justify-between px-md sticky top-0 z-20">
          <h1 className="text-xl font-extrabold tracking-tight socialhub-gradient-text font-sans">
            SocialHub
          </h1>
          <button
            className="text-on-surface-variant hover:text-white p-xs flex items-center justify-center focus:outline-none"
            onClick={logout}
            disabled={authLoading}
          >
            <span className="material-symbols-outlined text-[24px]">logout</span>
          </button>
        </header>

        {/* View Router */}
        <div className="w-full max-w-[935px] flex-grow">
          {tab === 'feed' && (
            <Feed
              onNavigateToCreate={() => setTab('create')}
              onViewProfile={(userId) => {
                setSelectedProfileUserId(userId);
                setTab('profile');
              }}
            />
          )}
          {tab === 'create' && <CreatePost onSuccess={() => setTab('feed')} />}
          {tab === 'discover' && (
            <Discover
              onViewProfile={(userId) => {
                setSelectedProfileUserId(userId);
                setTab('profile');
              }}
            />
          )}
          {tab === 'profile' && (
            <Profile
              userId={selectedProfileUserId}
              onViewProfile={(userId) => setSelectedProfileUserId(userId)}
            />
          )}
        </div>
      </div>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-[56px] border-t border-white/10 glass-panel flex items-center justify-around z-20">
        {/* Feed Tab Button */}
        <button
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full focus:outline-none transition-colors ${
            tab === 'feed' ? 'text-primary' : 'text-on-surface-variant'
          }`}
          onClick={() => setTab('feed')}
        >
          <span className="material-symbols-outlined text-[26px]">home</span>
        </button>

        {/* Discover Tab Button */}
        <button
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full focus:outline-none transition-colors ${
            tab === 'discover' ? 'text-primary' : 'text-on-surface-variant'
          }`}
          onClick={() => setTab('discover')}
        >
          <span className="material-symbols-outlined text-[26px]">explore</span>
        </button>

        {/* Create Post Tab Button */}
        <button
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full focus:outline-none transition-colors ${
            tab === 'create' ? 'text-primary' : 'text-on-surface-variant'
          }`}
          onClick={() => setTab('create')}
        >
          <span className="material-symbols-outlined text-[26px]">add_box</span>
        </button>

        {/* Profile Tab Button */}
        <button
          className={`flex flex-col items-center justify-center w-12 h-12 rounded-full focus:outline-none transition-colors ${
            tab === 'profile' && !selectedProfileUserId ? 'text-primary' : 'text-on-surface-variant'
          }`}
          onClick={handleProfileNav}
        >
          <span className="material-symbols-outlined text-[26px]">person</span>
        </button>
      </nav>
    </div>
  );
}
