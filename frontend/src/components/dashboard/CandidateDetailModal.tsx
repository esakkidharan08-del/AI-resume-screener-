import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertTriangle, FileText, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, LabelList } from 'recharts';
import type { CandidateResult } from '../../types';
import { ScoreGauge, scoreTier } from '../common/ScoreGauge';

interface CandidateDetailModalProps {
  candidate: CandidateResult | null;
  onClose: () => void;
}

const recommendation = (score: number) => {
  if (score >= 80) return 'Advance to a technical interview.';
  if (score >= 60) return 'Worth a phone screen to confirm fit.';
  return 'Review carefully against the missing requirements before proceeding.';
};

export const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({ candidate, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!candidate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [candidate, onClose]);

  if (!candidate) return null;

  const tier = scoreTier(candidate.fit_score);
  const bars = [
    { name: 'Overall fit', value: candidate.fit_score, tone: tier.tone },
    { name: 'Keyword', value: candidate.keyword_score, tone: 'var(--brand-indigo)' },
    { name: 'Experience', value: candidate.experience_score, tone: 'var(--brand-cyan)' },
  ];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--overlay-bg)] backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="candidate-modal-title"
          className="w-full max-w-2xl bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-[var(--shadow-lift)] overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[var(--border-color)] flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white uppercase shrink-0"
                style={{ background: 'var(--grad-primary)' }}
              >
                {candidate.candidate_name.charAt(0)}
              </div>
              <div className="min-w-0">
                <h2 id="candidate-modal-title" className="font-display font-bold text-xl text-[var(--text-heading)] truncate">
                  {candidate.candidate_name}
                </h2>
                <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 mt-0.5">
                  <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="truncate">{candidate.filename}</span>
                </p>
              </div>
            </div>
            <button ref={closeRef} onClick={onClose} className="btn btn-ghost p-2 rounded-xl focus-ring shrink-0" aria-label="Close candidate detail">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">
            {/* Score overview: gauge + breakdown chart */}
            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 items-center p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
              <div className="flex flex-col items-center gap-2 justify-self-center">
                <ScoreGauge value={candidate.fit_score} size={132} />
                <span className="text-xs font-semibold" style={{ color: tier.tone }}>{tier.label}</span>
              </div>
              <div>
                <div className="text-xs font-semibold text-[var(--text-secondary)] mb-2">Score breakdown</div>
                <ResponsiveContainer width="100%" height={150}>
                  <BarChart data={bars} layout="vertical" margin={{ left: 0, right: 28, top: 0, bottom: 0 }} barCategoryGap={10}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={78}
                      tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Bar dataKey="value" radius={[4, 4, 4, 4]} background={{ fill: 'var(--bg-elevated)', radius: 4 } as any}>
                      {bars.map((b, i) => (
                        <Cell key={i} fill={b.tone} />
                      ))}
                      <LabelList
                        dataKey="value"
                        position="right"
                        formatter={(v: any) => Number(v).toFixed(0)}
                        style={{ fill: 'var(--text-heading)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recommendation */}
            <div className="p-4 rounded-xl border flex items-start gap-3" style={{ background: 'var(--accent-glow)', borderColor: 'var(--border-color)' }}>
              <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <div>
                <div className="text-xs font-bold text-[var(--text-heading)]">Recommendation</div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{recommendation(candidate.fit_score)}</p>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[var(--text-secondary)]">Summary</h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-color)]">
                {candidate.summary}
              </p>
            </div>

            {/* Strengths & gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2.5 p-4 rounded-xl" style={{ background: 'var(--ok-fill)', border: '1px solid var(--ok-edge)' }}>
                <h4 className="text-xs font-bold flex items-center gap-2" style={{ color: 'var(--ok-text)' }}>
                  <CheckCircle2 className="w-4 h-4" />
                  Strengths (<span className="font-mono">{candidate.strengths.length}</span>)
                </h4>
                <ul className="space-y-1.5">
                  {candidate.strengths.map((str, i) => (
                    <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2">
                      <span style={{ color: 'var(--ok-text)' }}>•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2.5 p-4 rounded-xl" style={{ background: 'var(--warn-fill)', border: '1px solid var(--warn-edge)' }}>
                <h4 className="text-xs font-bold flex items-center gap-2" style={{ color: 'var(--warn-text)' }}>
                  <AlertTriangle className="w-4 h-4" />
                  Gaps (<span className="font-mono">{candidate.red_flags.length}</span>)
                </h4>
                <ul className="space-y-1.5">
                  {candidate.red_flags.length > 0 ? (
                    candidate.red_flags.map((flag, i) => (
                      <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2">
                        <span style={{ color: 'var(--warn-text)' }}>•</span>
                        <span>{flag}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-xs text-[var(--text-secondary)]">No gaps flagged.</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-[var(--text-secondary)] block mb-2">
                  Matched skills (<span className="font-mono">{candidate.matching_skills.length}</span>)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.matching_skills.length > 0 ? (
                    candidate.matching_skills.map((skill, i) => (
                      <span key={i} className="chip chip-ok px-2.5 py-1 text-xs">{skill}</span>
                    ))
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">No exact skill matches identified.</span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold text-[var(--text-secondary)] block mb-2">
                  Missing requirements (<span className="font-mono">{candidate.missing_skills.length}</span>)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.missing_skills.length > 0 ? (
                    candidate.missing_skills.map((skill, i) => (
                      <span key={i} className="chip chip-bad px-2.5 py-1 text-xs">{skill}</span>
                    ))
                  ) : (
                    <span className="text-xs" style={{ color: 'var(--ok-text)' }}>All key requirements matched.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[var(--border-color)] flex justify-end">
            <button onClick={onClose} className="btn btn-secondary px-5 py-2 text-xs focus-ring">Close</button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
