import React from 'react';

export const SkeletonCard: React.FC = () => (
  <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="skeleton h-9 w-9 rounded-lg" />
        <div className="skeleton h-4 w-28 rounded" />
      </div>
      <div className="skeleton h-14 w-14 rounded-full" />
    </div>
    <div className="skeleton h-12 w-full rounded-xl" />
    <div className="flex gap-2">
      <div className="skeleton h-6 w-16 rounded-full" />
      <div className="skeleton h-6 w-20 rounded-full" />
      <div className="skeleton h-6 w-14 rounded-full" />
    </div>
    <div className="skeleton h-9 w-full rounded-xl" />
  </div>
);

export const SkeletonTable: React.FC = () => (
  <div className="w-full space-y-3">
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className="h-16 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="skeleton w-9 h-9 rounded-lg" />
          <div className="skeleton h-4 w-40 rounded" />
        </div>
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
    ))}
  </div>
);
