import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import type { ToastMessage } from '../../types';

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const config = {
    success: { icon: <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--ok-text)' }} />, accent: 'var(--ok-text)' },
    error: { icon: <XCircle className="w-5 h-5 shrink-0" style={{ color: 'var(--bad-text)' }} />, accent: 'var(--bad-text)' },
    warning: { icon: <AlertTriangle className="w-5 h-5 shrink-0" style={{ color: 'var(--warn-text)' }} />, accent: 'var(--warn-text)' },
    info: { icon: <Info className="w-5 h-5 shrink-0" style={{ color: 'var(--info-text)' }} />, accent: 'var(--info-text)' },
  }[toast.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-auto relative overflow-hidden p-4 pl-5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-lift)] flex items-start gap-3"
    >
      <span className="absolute left-0 top-0 bottom-0 w-1" style={{ background: config.accent }} aria-hidden="true" />
      {config.icon}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-[var(--text-heading)]">{toast.title}</h4>
        {toast.description && <p className="text-xs text-[var(--text-secondary)] mt-0.5">{toast.description}</p>}
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="btn btn-ghost p-1 rounded-lg focus-ring"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
