import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] animate-pulse space-y-4">
    <div className="flex items-center justify-between">
      <div className="h-6 w-1/3 bg-[var(--bg-elevated)] rounded-lg"></div>
      <div className="h-6 w-16 bg-[var(--bg-elevated)] rounded-full"></div>
    </div>
    <div className="h-4 w-2/3 bg-[var(--bg-elevated)] rounded"></div>
    <div className="space-y-2 pt-2">
      <div className="h-3 w-full bg-[var(--hover-bg)] rounded"></div>
      <div className="h-3 w-4/5 bg-[var(--hover-bg)] rounded"></div>
    </div>
    <div className="flex gap-2 pt-2">
      <div className="h-6 w-20 bg-[var(--bg-elevated)] rounded-full"></div>
      <div className="h-6 w-20 bg-[var(--bg-elevated)] rounded-full"></div>
      <div className="h-6 w-20 bg-[var(--bg-elevated)] rounded-full"></div>
    </div>
  </div>
);

export const SkeletonTable: React.FC = () => (
  <div className="w-full space-y-3 animate-pulse">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="h-16 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-[var(--bg-elevated)] rounded-full"></div>
          <div className="h-4 w-40 bg-[var(--bg-elevated)] rounded"></div>
        </div>
        <div className="h-4 w-24 bg-[var(--bg-elevated)] rounded"></div>
        <div className="h-6 w-16 bg-[var(--bg-elevated)] rounded-full"></div>
      </div>
    ))}
  </div>
);
