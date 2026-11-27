import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanLine, Mail, Lock, User, Building2, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await register(email, password, fullName, company);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed. Please check your information.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { id: 'fullName', label: 'Full name', icon: User, type: 'text', value: fullName, set: setFullName, placeholder: 'Sarah Connor', required: false },
    { id: 'email', label: 'Work email *', icon: Mail, type: 'email', value: email, set: setEmail, placeholder: 'sarah@company.com', required: true },
    { id: 'company', label: 'Company or agency', icon: Building2, type: 'text', value: company, set: setCompany, placeholder: 'Talent Partners', required: false },
  ];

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
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)]">Create your account</h2>
          <p className="text-xs text-[var(--text-secondary)]">Run your first resume screening in under a minute.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="card p-8 space-y-6 shadow-[var(--shadow-lift)]">
          {error && (
            <div className="p-3.5 rounded-xl chip-bad text-xs flex items-start gap-2.5" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.id}>
                  <label htmlFor={f.id} className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">{f.label}</label>
                  <div className="relative">
                    <Icon className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input id={f.id} type={f.type} required={f.required} value={f.value} onChange={(e) => f.set(e.target.value)} placeholder={f.placeholder} className="input pl-10 pr-4 py-2.5 text-xs" />
                  </div>
                </div>
              );
            })}

            <div>
              <label htmlFor="password" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3.5 pointer-events-none" />
                <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" className="input pl-10 pr-4 py-2.5 text-xs" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 text-xs focus-ring">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (<><span>Create account</span><ArrowRight className="w-4 h-4" /></>)}
            </button>
          </form>
        </motion.div>

        <p className="text-center text-xs text-[var(--text-muted)]">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold hover:underline focus-ring rounded" style={{ color: 'var(--accent)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};
