import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, FileText } from 'lucide-react';
import type { CandidateResult } from '../../types';
import { ScoreGauge, scoreTier } from '../common/ScoreGauge';

interface CandidateCardProps {
  candidate: CandidateResult;
  rank: number;
  onOpenDetail: (candidate: CandidateResult) => void;
}

const rankStyle = (rank: number) => {
  if (rank === 1) return { color: 'var(--warn-text)', background: 'var(--warn-fill)', borderColor: 'var(--warn-edge)' };
  return { color: 'var(--text-secondary)', background: 'var(--bg-elevated)', borderColor: 'var(--border-color)' };
};

const Meter: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div>
    <div className="flex justify-between text-[11px] font-medium text-[var(--text-secondary)] mb-1">
      <span>{label}</span>
      <span className="font-mono text-[var(--text-heading)]">{value.toFixed(0)}</span>
    </div>
    <div className="w-full h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${value}%`, background: 'var(--grad-arc)' }} />
    </div>
  </div>
);

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, rank, onOpenDetail }) => {
  const tier = scoreTier(candidate.fit_score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card card-interactive p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-7 h-7 rounded-lg border text-xs font-bold font-mono flex items-center justify-center shrink-0"
            style={rankStyle(rank)}
          >
            {rank}
          </span>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-[var(--text-heading)] truncate">{candidate.candidate_name}</h3>
            <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 mt-0.5">
              <FileText className="w-3.5 h-3.5 shrink-0 text-[var(--text-icon)]" />
              <span className="truncate max-w-[160px]">{candidate.filename}</span>
            </p>
          </div>
        </div>
        <ScoreGauge value={candidate.fit_score} size={72} stroke={7} showValue={true} />
      </div>

      <span className="text-[11px] font-semibold self-start px-2 py-0.5 rounded-full" style={{ color: tier.tone, background: 'var(--bg-elevated)' }}>
        {tier.label}
      </span>

      {/* Sub-scores */}
      <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
        <Meter label="Keyword" value={candidate.keyword_score} />
        <Meter label="Experience" value={candidate.experience_score} />
      </div>

      {/* Skills */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {candidate.matching_skills.slice(0, 5).map((skill, i) => (
            <span key={i} className="chip chip-ok px-2 py-0.5 text-[11px]">{skill}</span>
          ))}
          {candidate.matching_skills.length > 5 && (
            <span className="text-[10px] font-medium text-[var(--text-muted)] self-center font-mono">
              +{candidate.matching_skills.length - 5}
            </span>
          )}
          {candidate.matching_skills.length === 0 && (
            <span className="text-[11px] text-[var(--text-muted)]">No direct skill matches</span>
          )}
        </div>
        {candidate.missing_skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {candidate.missing_skills.slice(0, 3).map((skill, i) => (
              <span key={i} className="chip chip-bad px-2 py-0.5 text-[11px]">{skill}</span>
            ))}
            {candidate.missing_skills.length > 3 && (
              <span className="text-[10px] font-medium text-[var(--text-muted)] self-center font-mono">
                +{candidate.missing_skills.length - 3} missing
              </span>
            )}
          </div>
        )}
      </div>

      <button
        onClick={() => onOpenDetail(candidate)}
        className="btn btn-secondary w-full py-2.5 text-xs mt-auto focus-ring"
      >
        <span>View full analysis</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
