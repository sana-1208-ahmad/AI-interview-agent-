import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; role: string; avatar: string }) => void;
  initialMode?: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Senior AI Evaluator');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Strict validation
    if (!email || !email.includes('@') || !email.includes('.')) {
      setErrorMessage('Invalid email or password. Please try again.');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('Invalid email or password. Please try again.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        name: name || (email ? email.split('@')[0] : 'Enterprise Evaluator'),
        email: email,
        role: role,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      });
      onClose();
    }, 600);
  };

  const handleQuickDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        name: 'Sarah Chen',
        email: 'sarah.chen@enterprise.ai',
        role: 'Director of AI Engineering',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      });
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl dark:bg-[#080d1a]/95 bg-white border dark:border-white/15 border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden">
        
        {/* Glow Accent */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-600/30 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl dark:bg-white/5 bg-slate-100 dark:text-slate-400 text-slate-500 hover:dark:bg-white/10 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-blue-500/10 bg-blue-50 dark:border-blue-500/20 border-blue-200 border text-blue-500 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>ENTERPRISE PORTAL AUTH</span>
          </div>

          <h2 className="text-2xl font-black dark:text-white text-slate-900 tracking-tight">
            {mode === 'login' ? 'Welcome Back to ABTalks AI' : 'Create Enterprise Account'}
          </h2>
          <p className="text-xs dark:text-slate-400 text-slate-500">
            {mode === 'login'
              ? 'Sign in to access candidate profiles, live evaluations, and analytics.'
              : 'Start benchmarking AI engineering talent across 31-day curriculum.'}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 rounded-2xl dark:bg-white/5 bg-slate-100 dark:border-white/10 border-slate-200 border">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMessage('');
            }}
            className={`py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : 'dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMessage('');
            }}
            className={`py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'signup'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : 'dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Alert Message */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 text-xs font-bold flex items-center justify-between">
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 1-CLICK QUICK DEMO LOGIN (High Visibility) */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 border dark:border-blue-500/30 border-blue-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold dark:text-blue-300 text-blue-800 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              Instant Evaluator Access
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-md dark:bg-blue-500/20 bg-blue-100 font-bold dark:text-blue-300 text-blue-700">
              Demo Mode
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickDemoLogin}
            disabled={isLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Quick Demo Login (Director Access)</span>
            <ArrowRight className="w-3.5 h-3.5 ml-auto" />
          </button>
        </div>

        <div className="relative flex items-center justify-center my-2">
          <div className="w-full border-t dark:border-white/10 border-slate-200" />
          <span className="absolute px-3 text-[10px] font-bold dark:bg-[#080d1a] bg-white dark:text-slate-500 text-slate-400 uppercase">
            or sign in with credentials
          </span>
        </div>

        {/* Standard Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-[11px] font-bold dark:text-slate-300 text-slate-700 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-blue-500" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full p-3 rounded-xl dark:bg-white/5 bg-slate-50 border dark:border-white/15 border-slate-300 dark:text-white text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-bold dark:text-slate-300 text-slate-700 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-blue-500" />
              <span>Enterprise Email</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full p-3 rounded-xl dark:bg-white/5 bg-slate-50 border dark:border-white/15 border-slate-300 dark:text-white text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold dark:text-slate-300 text-slate-700 flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-blue-500" />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full p-3 rounded-xl dark:bg-white/5 bg-slate-50 border dark:border-white/15 border-slate-300 dark:text-white text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>{mode === 'login' ? 'Sign In to Portal' : 'Create Enterprise Account'}</span>
            )}
          </button>
        </form>

        {/* Footer info */}
        <p className="text-[10px] text-center dark:text-slate-500 text-slate-400">
          Protected by ABTalks Enterprise SSL &amp; Breeth Memory Security
        </p>
      </div>
    </div>
  );
};
