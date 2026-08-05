import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertTriangle, FileText, Sparkles } from 'lucide-react';
import type { CandidateResult } from '../../types';
import { Badge } from '../common/Badge';

interface CandidateDetailModalProps {
  candidate: CandidateResult | null;
  onClose: () => void;
}

export const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({ candidate, onClose }) => {
  if (!candidate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--overlay-bg)] backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-[var(--border-color)] flex items-start justify-between bg-[var(--bg-surface)] sticky top-0 z-10 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white uppercase shadow-lg shadow-indigo-500/20">
                {candidate.candidate_name.charAt(0)}
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">{candidate.candidate_name}</h2>
                <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 mt-0.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{candidate.filename}</span>
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--hover-bg)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-6 overflow-y-auto">
            {/* Fit Score Overview Header Card */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-[var(--bg-surface)] border border-indigo-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Overall Fit Score</span>
                <h3 className="text-3xl font-display font-extrabold text-white flex items-center gap-2">
                  {candidate.fit_score.toFixed(1)}%
                  <span className="text-xs font-medium text-[var(--text-secondary)] font-sans">/ 100%</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center sm:text-right border-t sm:border-t-0 sm:border-l border-[var(--border-color)] pt-3 sm:pt-0 sm:pl-6 w-full sm:w-auto">
                <div>
                  <span className="text-[11px] text-[var(--text-secondary)] block font-medium">Keyword Match</span>
                  <span className="text-base font-bold text-indigo-300">{candidate.keyword_score}%</span>
                </div>
                <div>
                  <span className="text-[11px] text-[var(--text-secondary)] block font-medium">Experience Score</span>
                  <span className="text-base font-bold text-emerald-400">{candidate.experience_score}%</span>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                AI Recruiter Summary
              </h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)]">
                {candidate.summary}
              </p>
            </div>

            {/* Strengths & Red Flags */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Strengths */}
              <div className="space-y-2.5 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Key Strengths ({candidate.strengths.length})
                </h4>
                <ul className="space-y-1.5">
                  {candidate.strengths.map((str, i) => (
                    <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Red Flags / Gaps */}
              <div className="space-y-2.5 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <h4 className="text-xs font-bold text-amber-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Potential Skill Gaps ({candidate.red_flags.length})
                </h4>
                <ul className="space-y-1.5">
                  {candidate.red_flags.map((flag, i) => (
                    <li key={i} className="text-xs text-[var(--text-secondary)] flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Matched vs Missing Skills */}
            <div className="space-y-4 pt-2">
              <div>
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                  Matched Skills ({candidate.matching_skills.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.matching_skills.length > 0 ? (
                    candidate.matching_skills.map((skill, i) => (
                      <Badge key={i} variant="purple" size="sm">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">No exact skill matches identified.</span>
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                  Missing Job Requirements ({candidate.missing_skills.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.missing_skills.length > 0 ? (
                    candidate.missing_skills.map((skill, i) => (
                      <Badge key={i} variant="error" size="sm">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-400">All key requirements matched!</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-surface)] flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
            >
              Close Candidate View
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
