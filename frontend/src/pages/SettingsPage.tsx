import React, { useState } from 'react';
import { User, Moon, Sun, Save, CheckCircle2 } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { authService } from '../services/authService';

export const SettingsPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [fullName, setFullName] = useState<string>(user?.full_name || '');
  const [company, setCompany] = useState<string>(user?.company || '');
  const [role, setRole] = useState<string>(user?.role || 'Recruiter');
  const [saving, setSaving] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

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
    <AppLayout pageTitle="Settings & Preferences">
      <div className="max-w-3xl space-y-8">
        <div className="pb-4 border-b border-[var(--border-color)]">
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">
            Account & Preferences
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Manage your personal recruiter profile and application theme settings.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Profile settings updated successfully!</span>
          </div>
        )}

        {/* Profile Settings Card */}
        <form onSubmit={handleSaveProfile} className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-6">
          <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-400" />
            Profile Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-muted)] text-xs cursor-not-allowed"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Company / Organization</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Recruiter Role</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Senior Technical Recruiter"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-color)] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>

        {/* Theme Settings Card */}
        <div className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-4">
          <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" />
            Appearance Theme
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-semibold text-[var(--text-heading)]">Dark / Light Mode</h4>
              <p className="text-[11px] text-[var(--text-secondary)]">Toggle interface theme appearance</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--hover-bg)] transition-colors flex items-center gap-2"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light Theme</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span>Dark Theme</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
