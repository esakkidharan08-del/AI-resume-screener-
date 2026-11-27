import React from 'react';
import { Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  pageTitle?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu, pageTitle = 'Dashboard' }) => {
  const { user } = useAuth();

  return (
    <header className="h-16 border-b border-[var(--border-color)] glass-nav sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden btn btn-ghost p-2 rounded-xl focus-ring"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold font-display text-[var(--text-heading)] tracking-tight">{pageTitle}</h1>
      </div>

      {user && (
        <div className="flex items-center gap-2.5 pl-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-semibold text-[var(--text-heading)] leading-tight">{user.full_name || 'Recruiter'}</span>
            <span className="text-[10px] text-[var(--text-secondary)] leading-tight">{user.company || user.email}</span>
          </div>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white uppercase"
            style={{ background: 'var(--grad-primary)' }}
          >
            {(user.full_name || user.email).charAt(0)}
          </div>
        </div>
      )}
    </header>
  );
};
