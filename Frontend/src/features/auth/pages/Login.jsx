import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * UI Layer - Login.jsx
 * Responsibility: Renders the login screen using Stitch styles.
 * Connects inputs to state and fires orchestration hooks. Displays errors and loading.
 */
export function Login({ onNavigateToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
    } catch (err) {
      // Error handled by hook and exposed through state
    }
  };

  return (
    <div className="text-on-surface min-h-screen w-full flex flex-col justify-center items-center p-margin-mobile md:p-margin-desktop relative overflow-hidden bg-background">
      {/* Decorative Gradient Orbs for Depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-container opacity-20 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-secondary-container opacity-20 blur-[100px] pointer-events-none"></div>

      <main className="w-full max-w-[400px] z-10">
        {/* Login Card */}
        <div className="glass-card rounded-xl p-lg flex flex-col items-center">
          {/* Brand Logo */}
          <h1 className="text-4xl font-extrabold tracking-tight socialhub-gradient-text mb-xl mt-md font-sans">
            SocialHub
          </h1>

          {/* Error Banner */}
          {error && (
            <div className="w-full bg-error-container/20 border border-error/30 rounded-md p-sm mb-md text-center">
              <p className="text-error text-xs font-semibold">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form className="w-full flex flex-col gap-md" onSubmit={handleSubmit}>
            {/* Username Input */}
            <div className="relative w-full">
              <input
                className="input-glass w-full rounded-md px-md py-sm font-sans text-sm text-on-surface placeholder-on-surface-variant focus:ring-0"
                id="username"
                type="text"
                placeholder="Phone number, username, or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {/* Password Input */}
            <div className="relative w-full">
              <input
                className="input-glass w-full rounded-md px-md py-sm pr-12 font-sans text-sm text-on-surface placeholder-on-surface-variant focus:ring-0"
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors focus:outline-none"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={loading}
              >
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>

            {/* Login Button */}
            <button
              className="socialhub-gradient-bg text-white font-semibold text-xs rounded-md py-sm mt-sm transition-all duration-300 hover:opacity-90 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log in'}
            </button>

            {/* Or Divider */}
            <div className="flex items-center gap-md my-md">
              <div className="h-px bg-white/10 flex-grow"></div>
              <span className="text-[10px] font-semibold text-on-surface-variant uppercase">OR</span>
              <div className="h-px bg-white/10 flex-grow"></div>
            </div>

            {/* Facebook Login Alternative */}
            <button
              className="flex justify-center items-center gap-sm text-primary hover:text-white transition-colors font-semibold text-xs"
              type="button"
              onClick={() => alert('Social Auth is currently unavailable.')}
            >
              <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
              </svg>
              Log in with Facebook
            </button>

            {/* Forgot Password */}
            <div className="text-center mt-sm">
              <a
                className="text-[11px] font-medium text-on-surface-variant hover:text-on-surface transition-colors"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Password reset link is not configured.');
                }}
              >
                Forgot password?
              </a>
            </div>
          </form>
        </div>

        {/* Sign Up Card */}
        <div className="glass-card rounded-xl p-md mt-md flex justify-center items-center gap-xs">
          <span className="text-sm text-on-surface-variant">Don't have an account?</span>
          <button
            className="text-xs font-semibold text-primary hover:text-white transition-colors"
            onClick={onNavigateToRegister}
          >
            Sign up
          </button>
        </div>

        {/* Get the App */}
        <div className="text-center mt-lg">
          <p className="text-sm text-on-surface-variant mb-md">Get the app.</p>
          <div className="flex justify-center gap-md">
            <a className="hover:opacity-80 transition-opacity" href="#" onClick={(e) => e.preventDefault()}>
              <div
                className="bg-cover bg-center w-[136px] h-[40px] rounded-md border border-white/10"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBaU5wIOtqxzwN8T1Ur5VYJecn0uJk9U4d7DOquleMK7mxkYLpOvunTr7vpLgpc-qPEGWCByT4zqwSHfxurVtSg88AGJHnqKbR2ccolNoon6CCLLOKgduBAKCn7BSUDwfw-0ccM9IbReX6_gz8Xm1Xrbo-gCjL5PLs307ypXATm10Ehv4na6LfwoyMsooXdrcmGRoISKym-Fh-XEP4wt7EJVqKK5_TiycYC6vID18OxUepxNRHzJREI4G7mKRNKPwjDH0TfaDuSj5o')",
                }}
              ></div>
            </a>
            <a className="hover:opacity-80 transition-opacity" href="#" onClick={(e) => e.preventDefault()}>
              <div
                className="bg-cover bg-center w-[136px] h-[40px] rounded-md border border-white/10"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXBzbDTYIsvJaMl6NAeL-8F-PAaAGaqdTNfDRzhQHBZbIgsyezReyfleps8fzeZ57JqhE4Sf2KEvjwdZpwFPv44vN7pxCN1xcKaJz1nTw69fJwfMdgpRpVGceMe089TJUpqXGcGGfKInLi58k7eCyXIDs9-5P_yYReXGeZyfyKqlLJsAnT4zQwChOqkwCcXRZmQeWCZSdi84GgYdiUup_t5W1ztqPmnikTtAMlf9Qq9rEeSGt5p-bXnQ96R-Th5BRnMwRokEqtlW2aM')",
                }}
              ></div>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-transparent w-full py-8 mt-auto z-10">
        <div className="flex flex-wrap justify-center gap-4 px-margin-mobile max-w-7xl mx-auto">
          {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms'].map((item) => (
            <a
              key={item}
              className="text-[11px] font-medium text-on-surface-variant hover:text-primary transition-colors"
              href="#"
              onClick={(e) => e.preventDefault()}
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex justify-center mt-sm">
          <span className="text-[11px] font-medium text-on-surface-variant">© 2026 SocialHub</span>
        </div>
      </footer>
    </div>
  );
}
