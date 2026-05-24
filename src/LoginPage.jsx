import React, { useState } from 'react';
import { BotIcon, EyeIcon, EyeOffIcon, GoogleIcon } from './Icons';
import { auth, googleProvider } from './firebase';
import { signInWithPopup } from 'firebase/auth';
import { API_URL, APP_CONFIG } from './config';

export const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', fullName: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ email: '', password: '', fullName: '' });
    setError('');
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password || (!isLogin && !formData.fullName)) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/signup";
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password, fullName: formData.fullName };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Authentication failed");
      }

      if (isLogin) {
        if (onLogin) onLogin(data.access_token, data.username);
      } else {
        alert("Account created! Please sign in.");
        setIsLogin(true);
      }
    } catch (err) {
      console.warn("API Error caught:", err);
      if (err.message.includes("Failed to fetch")) {
        alert("Demo Mode: API not detected. Simulating login.");
        if (onLogin) onLogin("demo-token", formData.email);
        return;
      }
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError('');

    if (!auth || !googleProvider) {
      setError("Google Sign-In is not configured in this environment.");
      return;
    }

    setIsLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const token = await user.getIdToken();

      if (onLogin) {
        onLogin(token, user.displayName || user.email);
      }

    } catch (err) {
      console.error("Google Auth Error:", err);
      if (err.code === 'auth/popup-closed-by-user') {
        setError("Sign-in cancelled.");
      } else {
        setError(err.message || "Failed to sign in with Google.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-[#0C2B4E]">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md p-8 m-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl">

        <img
          src={APP_CONFIG.logo}
          alt="FAST University Logo"
          className="absolute top-4 right-4 w-14 h-auto object-contain opacity-80"
          onError={(e) => { e.target.style.display = 'none' }}
        />

        <div className="text-center mb-6 mt-4">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-lg">
            <BotIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {isLogin ? 'Welcome ' : 'Create Account'}
          </h1>
          <p className="mt-2 text-sm text-blue-200">
            {isLogin ? `Sign in to access ${APP_CONFIG.name}` : 'Join us to explore AI'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-blue-200 uppercase tracking-wider mb-1">Full Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 text-white bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none placeholder-white/30 transition-all"
                placeholder="Tayyab"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-blue-200 uppercase tracking-wider mb-1">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 text-white bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none placeholder-white/30 transition-all"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-blue-200 uppercase tracking-wider mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-3 text-white bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent outline-none placeholder-white/30 transition-all pr-12"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-200 hover:text-white transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 mt-2 text-white font-bold bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 text-blue-200 bg-transparent backdrop-blur-xl">Or continue with</span>
          </div>
        </div>

        <button
          onClick={handleGoogleAuth}
          type="button"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 py-3 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <GoogleIcon className="w-5 h-5" />
          <span className="font-medium group-hover:text-white text-gray-200">Google</span>
        </button>

        <div className="mt-6 border-t border-white/10 pt-4 text-center">
          <p className="text-sm text-blue-200">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={toggleMode}
              className="ml-2 font-semibold text-cyan-300 hover:text-cyan-200 underline decoration-cyan-500/30 underline-offset-4 transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};