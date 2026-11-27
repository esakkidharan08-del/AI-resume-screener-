import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple';
  size?: 'sm' | 'md';
  /** use tabular mono numerals, for scores and counts */
  mono?: boolean;
}

const variantClass: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'chip-neutral',
  success: 'chip-ok',
  warning: 'chip-warn',
  error: 'chip-bad',
  info: 'chip-info',
  purple: 'chip-brand',
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'sm', mono = false }) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-sm';
  return (
    <span className={`chip ${variantClass[variant]} ${sizeClasses} ${mono ? 'font-mono' : 'font-medium'}`}>
      {children}
    </span>
  );
};
