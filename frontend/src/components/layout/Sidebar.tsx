import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  HelpCircle,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ScanLine,
  Moon,
  Sun,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const isEffectivelyCollapsed = collapsed && !mobileOpen;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Screening History', path: '/history', icon: History },
    { label: 'How It Works', path: '/how-it-works', icon: HelpCircle },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[var(--overlay-bg)] backdrop-blur-sm lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[var(--sidebar-bg)] glass-nav border-r transition-all duration-300 w-64 ${
          collapsed ? 'lg:w-20' : 'lg:w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        aria-label="Primary"
      >
        {/* Brand */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--grad-primary)' }}>
              <ScanLine className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            {!isEffectivelyCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-display text-lg font-bold text-[var(--text-heading)] tracking-tight leading-tight">
                  Screen<span style={{ color: 'var(--accent)' }}>AI</span>
                </span>
                <span className="text-[11px] text-[var(--text-secondary)] truncate">Recruiter workspace</span>
              </div>
            )}
          </div>

          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex btn btn-ghost p-1.5 rounded-lg focus-ring"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `relative flex items-center gap-3.5 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors focus-ring ${
                    isActive
                      ? 'text-[var(--text-heading)] bg-[var(--accent-glow)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--hover-bg)]'
                  } ${isEffectivelyCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isEffectivelyCollapsed ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    {isActive && !isEffectivelyCollapsed && (
                      <span
                        className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full"
                        style={{ background: 'var(--grad-arc)' }}
                        aria-hidden="true"
                      />
                    )}
                    <Icon
                      className="w-5 h-5 shrink-0"
                      style={isActive ? { color: 'var(--accent)' } : undefined}
                    />
                    {!isEffectivelyCollapsed && <span className="truncate">{item.label}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Scoring method note (real info about how the engine works) */}
        {!isEffectivelyCollapsed && (
          <div className="mx-3 mb-4 p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] space-y-1.5">
            <div className="text-xs font-semibold text-[var(--text-heading)]">Scoring model</div>
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
              Fit score blends keyword coverage, TF-IDF similarity, and experience match.
            </p>
          </div>
        )}

        {/* Footer: theme, logout, profile */}
        <div className="p-3 border-t border-[var(--border-color)] space-y-1.5">
          <button
            onClick={toggleTheme}
            className={`btn btn-ghost w-full gap-3 px-3 py-2.5 rounded-xl text-xs focus-ring ${
              isEffectivelyCollapsed ? 'justify-center px-0' : 'justify-start'
            }`}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--warn-text)' }} />
            ) : (
              <Moon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            )}
            {!isEffectivelyCollapsed && <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>}
          </button>

          <button
            onClick={handleLogout}
            className={`btn w-full gap-3 px-3 py-2.5 rounded-xl text-xs focus-ring text-[var(--bad-text)] hover:bg-[var(--bad-fill)] ${
              isEffectivelyCollapsed ? 'justify-center px-0' : 'justify-start'
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isEffectivelyCollapsed && <span>Sign out</span>}
          </button>

          {!isEffectivelyCollapsed && user && (
            <div className="flex items-center gap-3 pt-2 mt-1 border-t border-[var(--border-color)] px-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white uppercase shrink-0"
                style={{ background: 'var(--grad-primary)' }}
              >
                {user.full_name.charAt(0) || user.email.charAt(0)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[var(--text-heading)] truncate">{user.full_name || 'Recruiter'}</span>
                <span className="text-[10px] text-[var(--text-secondary)] truncate">{user.email}</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
