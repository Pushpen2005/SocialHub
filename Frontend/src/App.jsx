import React, { useEffect, useState } from 'react';
import { AuthProvider } from './features/auth/store/auth.context';
import { PostProvider } from './features/posts/store/post.context';
import { FollowProvider } from './features/posts/store/follow.context';
import { useAuth } from './features/auth/hooks/useAuth';
import { Login } from './features/auth/pages/Login';
import { Register } from './features/auth/pages/Register';
import { Dashboard } from './features/auth/components/Dashboard';

function AppContent() {
  const { isAuthenticated, isInitializing, checkSession } = useAuth();
  const [view, setView] = useState('login'); // 'login' | 'register'

  // Attempt to restore session on mount
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  if (isInitializing) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background text-white relative overflow-hidden">
        {/* Decorative Ambient Glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-container opacity-20 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-secondary-container opacity-20 blur-[100px] pointer-events-none"></div>

        {/* Glass Loading Card */}
        <div className="glass-card rounded-xl p-lg flex flex-col items-center justify-center z-10 w-[240px] h-[160px]">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary mb-md"></div>
          <span className="text-sm font-semibold tracking-wide text-on-surface-variant">Loading SocialHub...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Dashboard />;
  }

  return view === 'login' ? (
    <Login onNavigateToRegister={() => setView('register')} />
  ) : (
    <Register onNavigateToLogin={() => setView('login')} />
  );
}

function App() {
  return (
    <AuthProvider>
      <PostProvider>
        <FollowProvider>
          <AppContent />
        </FollowProvider>
      </PostProvider>
    </AuthProvider>
  );
}

export default App;
