import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanLine, Mail, Lock, ArrowRight, AlertCircle, UserCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const LoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const expiredMessage = new URLSearchParams(location.search).get('expired') === 'true';

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(email, password, rememberMe);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('recruiter@screenai.io');
    setPassword('SecurePassword123!');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="aurora" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2 focus-ring rounded-lg">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--grad-primary)' }}>
              <ScanLine className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <span className="font-display text-2xl font-bold text-[var(--text-heading)] tracking-tight">
              Screen<span style={{ color: 'var(--accent)' }}>AI</span>
            </span>
          </Link>
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)]">Welcome back</h2>
          <p className="text-xs text-[var(--text-secondary)]">Sign in to your resume screening workspace.</p>
        </div>

        {expiredMessage && (
          <div className="p-3 rounded-xl chip-warn text-xs flex items-center gap-2" role="alert">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Your session expired. Please sign in again.</span>
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="card p-8 space-y-6 shadow-[var(--shadow-lift)]">
          {error && (
            <div className="p-3.5 rounded-xl chip-bad text-xs flex items-start gap-2.5" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Work email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3.5 pointer-events-none" />
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="recruiter@company.com" className="input pl-10 pr-4 py-2.5 text-xs" />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3.5 pointer-events-none" />
                <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="input pl-10 pr-4 py-2.5 text-xs" />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded border-[var(--input-border)] accent-[var(--accent-ring)]" />
              <span>Remember me for 30 days</span>
            </label>

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 text-xs focus-ring">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (<><span>Sign in</span><ArrowRight className="w-4 h-4" /></>)}
            </button>
          </form>

          <div className="pt-4 border-t border-[var(--border-color)]">
            <button type="button" onClick={handleFillDemo} className="btn btn-secondary w-full py-2.5 text-xs focus-ring">
              <UserCheck className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>Fill demo credentials</span>
            </button>
          </div>
        </motion.div>

        <p className="text-center text-xs text-[var(--text-muted)]">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold hover:underline focus-ring rounded" style={{ color: 'var(--accent)' }}>Sign up free</Link>
        </p>
      </div>
    </div>
  );
};
