import React, { useState } from 'react';
import { User, Moon, Sun, Save, CheckCircle2 } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { authService } from '../services/authService';

export const SettingsPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [company, setCompany] = useState(user?.company || '');
  const [role, setRole] = useState(user?.role || 'Recruiter');
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);
    try {
      const res = await authService.updateProfile(fullName, company, role);
      updateUser(res.user);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      alert('Failed to update profile settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout pageTitle="Settings">
      <div className="max-w-3xl space-y-8">
        <div className="pb-4 border-b border-[var(--border-color)]">
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">Account and preferences</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Manage your recruiter profile and interface theme.</p>
        </div>

        {savedSuccess && (
          <div className="p-4 rounded-xl chip-ok text-xs flex items-center gap-2" role="status">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile updated.</span>
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="card p-8 space-y-6">
          <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
            <User className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="s-name" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Full name</label>
              <input id="s-name" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="input px-4 py-2.5 text-xs" />
            </div>
            <div>
              <label htmlFor="s-email" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Email address</label>
              <input id="s-email" type="email" disabled value={user?.email || ''} className="input px-4 py-2.5 text-xs opacity-60 cursor-not-allowed" />
            </div>
            <div>
              <label htmlFor="s-company" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Company or organization</label>
              <input id="s-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="input px-4 py-2.5 text-xs" />
            </div>
            <div>
              <label htmlFor="s-role" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Role</label>
              <input id="s-role" type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Senior Technical Recruiter" className="input px-4 py-2.5 text-xs" />
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-color)] flex justify-end">
            <button type="submit" disabled={saving} className="btn btn-primary px-6 py-2.5 text-xs focus-ring">
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save changes'}</span>
            </button>
          </div>
        </form>

        <div className="card p-8 space-y-4">
          <h3 className="font-display font-bold text-base text-[var(--text-heading)]">Appearance</h3>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-semibold text-[var(--text-heading)]">Theme</h4>
              <p className="text-[11px] text-[var(--text-secondary)]">Choose dark or light mode.</p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)]" role="group" aria-label="Theme">
              {(['dark', 'light'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTheme(mode)}
                  aria-pressed={theme === mode}
                  className={`btn px-3 py-1.5 rounded-lg text-xs focus-ring ${theme === mode ? 'bg-[var(--bg-card)] text-[var(--text-heading)] shadow-[var(--shadow-card)]' : 'text-[var(--text-secondary)]'}`}
                >
                  {mode === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  <span className="capitalize">{mode}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
