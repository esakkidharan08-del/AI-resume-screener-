import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="aurora" aria-hidden="true" />
      <div className="relative z-10 max-w-md space-y-6">
        <div className="text-6xl font-display font-extrabold font-mono text-gradient">404</div>
        <h1 className="text-2xl font-display font-bold text-[var(--text-heading)]">Page not found</h1>
        <p className="text-xs text-[var(--text-secondary)]">The page or resource you requested does not exist.</p>
        <Link to="/" className="btn btn-primary inline-flex px-6 py-3 text-xs focus-ring">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>
      </div>
    </div>
  );
};
