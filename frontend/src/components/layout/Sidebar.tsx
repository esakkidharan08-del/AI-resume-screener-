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
  Sparkles,
  Zap,
  Moon,
  Sun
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
  onCloseMobile 
}) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  // Only collapse visually on desktop; mobile drawer is always full-width/expanded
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
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[var(--overlay-bg)] backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
       className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[var(--sidebar-bg)] border-r border-[var(--border-color)] transition-all duration-300 backdrop-blur-xl w-64 ${
  collapsed ? 'lg:w-20' : 'lg:w-64'
} ${
  mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
}`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {!isEffectivelyCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-display text-lg font-bold text-[var(--text-heading)] tracking-tight flex items-center gap-1.5">
                  Screen<span className="text-indigo-400">AI</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">PRO</span>
                </span>
                <span className="text-[11px] text-[var(--text-secondary)] truncate">Recruiter Intelligence</span>
              </div>
            )}
          </div>

          {/* Desktop Toggle Button */}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--hover-bg)] transition-colors"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-3 py-3 rounded-xl font-medium text-sm transition-all group ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-indigo-300 border border-indigo-500/30 shadow-inner'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--hover-bg)]'
                  } ${isEffectivelyCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isEffectivelyCollapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110`} />
                {!isEffectivelyCollapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </div>

        {/* Theme & Pro Feature Banner (if expanded) */}
        {!isEffectivelyCollapsed && (
          <div className="p-4 mx-3 mb-4 rounded-xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-[var(--bg-surface)] border border-indigo-500/20 text-xs space-y-2">
            <div className="flex items-center gap-2 text-indigo-300 font-semibold">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>TF-IDF + Skill Match v2</span>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed text-[11px]">
              AI Screening active. Instant fit scoring, gap analysis, and CSV reporting.
            </p>
          </div>
        )}

        {/* Footer Actions & Profile */}
        <div className="p-3 border-t border-[var(--border-color)] space-y-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--hover-bg)] transition-colors ${
              isEffectivelyCollapsed ? 'justify-center px-0' : ''
            }`}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400 shrink-0" />
            )}
            {!isEffectivelyCollapsed && <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>}
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors ${
              isEffectivelyCollapsed ? 'justify-center px-0' : ''
            }`}
            title="Log out"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isEffectivelyCollapsed && <span>Sign Out</span>}
          </button>

          {/* User Profile Footer */}
          {!isEffectivelyCollapsed && user && (
            <div className="flex items-center gap-3 pt-2 mt-2 border-t border-[var(--border-color)] px-1">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-xs font-bold text-white uppercase shrink-0">
                {user.full_name.charAt(0)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[var(--text-heading)] truncate">{user.full_name}</span>
                <span className="text-[10px] text-[var(--text-secondary)] truncate">{user.email}</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};