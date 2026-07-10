import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * UI Layer - Register.jsx
 * Responsibility: Renders the registration/sign-up screen using Stitch styles.
 * Connects inputs to state and fires orchestration hooks. Displays errors and loading.
 */
export function Register({ onNavigateToLogin }) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState(''); // Kept for UI design completeness
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { register, loading, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
    } catch (err) {
      // Error handled by hook and exposed through state
    }
  };

  return (
    <div className="text-on-background min-h-screen w-full flex items-center justify-center bg-grid-pattern relative overflow-hidden bg-background">
      {/* Ambient Glow Effects */}
      <div className="ambient-glow top-0 left-0 -translate-x-1/4 -translate-y-1/4"></div>
      <div
        className="ambient-glow bottom-0 right-0 translate-x-1/4 translate-y-1/4"
        style={{
          background: 'radial-gradient(circle, rgba(106, 28, 155, 0.15) 0%, rgba(255, 177, 192, 0.1) 50%, transparent 70%)',
        }}
      ></div>

      <main className="w-full max-w-[380px] px-margin-mobile z-10 relative">
        <div className="glass-panel rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] p-lg flex flex-col items-center">
          {/* Logo */}
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-primary via-tertiary to-secondary bg-clip-text text-transparent mb-md text-center mt-sm font-sans">
            SocialHub
          </h1>
          <p className="text-sm font-medium text-on-surface-variant text-center mb-lg">
            Sign up to see photos and videos from your friends.
          </p>

          {/* Social Sign up Button */}
          <button
            className="w-full btn-gradient rounded-lg py-sm px-md flex items-center justify-center gap-xs font-semibold text-xs text-white mb-lg shadow-md"
            onClick={() => alert('Social Sign Up is currently unavailable.')}
            disabled={loading}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              face_nod
            </span>
            Log in with Facebook
          </button>

          {/* Divider */}
          <div className="w-full flex items-center gap-md mb-lg">
            <div className="h-px bg-outline-variant/30 flex-1"></div>
            <span className="text-[10px] font-semibold text-on-surface-variant uppercase">OR</span>
            <div className="h-px bg-outline-variant/30 flex-1"></div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="w-full bg-error-container/20 border border-error/30 rounded-md p-sm mb-md text-center">
              <p className="text-error text-xs font-semibold">{error}</p>
            </div>
          )}

          {/* Registration Form */}
          <form className="w-full flex flex-col gap-sm mb-lg" onSubmit={handleSubmit}>
            {/* Email / Mobile */}
            <div className="relative">
              <input
                className="input-glass w-full rounded-md py-xs px-sm text-sm text-on-background placeholder:text-on-surface-variant/50 focus:ring-0"
                id="contact"
                type="text"
                placeholder="Mobile Number or Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {/* Full Name */}
            <div className="relative">
              <input
                className="input-glass w-full rounded-md py-xs px-sm text-sm text-on-background placeholder:text-on-surface-variant/50 focus:ring-0"
                id="fullname"
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Username */}
            <div className="relative">
              <input
                className="input-glass w-full rounded-md py-xs px-sm text-sm text-on-background placeholder:text-on-surface-variant/50 focus:ring-0"
                id="username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                className="input-glass w-full rounded-md py-xs px-sm text-sm text-on-background placeholder:text-on-surface-variant/50 focus:ring-0"
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <p className="text-[10px] font-medium text-on-surface-variant text-center mt-sm px-xs">
              People who use our service may have uploaded your contact information to SocialHub.{' '}
              <a className="text-primary hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                Learn More
              </a>
            </p>
            <p className="text-[10px] font-medium text-on-surface-variant text-center mb-md px-xs">
              By signing up, you agree to our{' '}
              <a className="text-primary hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                Terms
              </a>
              ,{' '}
              <a className="text-primary hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>{' '}
              and{' '}
              <a className="text-primary hover:underline" href="#" onClick={(e) => e.preventDefault()}>
                Cookies Policy
              </a>
              .
            </p>
            <button
              className="w-full btn-gradient rounded-lg py-sm font-semibold text-xs text-white shadow-md disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Signing up...' : 'Sign up'}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <div className="glass-panel rounded-xl shadow-lg p-md mt-md flex justify-center items-center">
          <p className="text-sm text-on-background">
            Have an account?{' '}
            <button
              className="text-primary font-bold hover:underline transition-colors focus:outline-none"
              onClick={onNavigateToLogin}
            >
              Log in
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
