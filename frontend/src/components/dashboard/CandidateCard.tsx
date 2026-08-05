import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, FileText } from 'lucide-react';
import type { CandidateResult } from '../../types';
import { Badge } from '../common/Badge';

interface CandidateCardProps {
  candidate: CandidateResult;
  rank: number;
  onOpenDetail: (candidate: CandidateResult) => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, rank, onOpenDetail }) => {
  const getScoreBadgeVariant = (score: number) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
    if (rank === 2) return 'bg-slate-300/20 text-slate-200 border-slate-400/30';
    if (rank === 3) return 'bg-amber-700/20 text-amber-400 border-amber-700/30';
    return 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-color)]';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl glass-card hover:border-indigo-500/40 transition-all duration-200 flex flex-col justify-between space-y-4 group"
    >
      {/* Header: Rank, Candidate Name, Fit Score */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center ${getRankBadge(rank)}`}>
            #{rank}
          </span>
          <div>
            <h3 className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-indigo-300 transition-colors">
              {candidate.candidate_name}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 mt-0.5">
              <FileText className="w-3.5 h-3.5 text-[var(--text-icon)]" />
              <span className="truncate max-w-[180px]">{candidate.filename}</span>
            </p>
          </div>
        </div>

        {/* Fit Score Gauge / Pill */}
        <div className="flex flex-col items-end">
          <Badge variant={getScoreBadgeVariant(candidate.fit_score)} size="md">
            {candidate.fit_score.toFixed(1)}% Match
          </Badge>
          <span className="text-[10px] text-[var(--text-muted)] mt-1 font-medium">Overall Fit Score</span>
        </div>
      </div>

      {/* Metric Breakdown Bars */}
      <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
        <div>
          <div className="flex justify-between text-[11px] font-medium text-[var(--text-secondary)] mb-1">
            <span>Keyword Match</span>
            <span className="text-[var(--text-heading)]">{candidate.keyword_score}%</span>
          </div>
          <div className="w-full h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              style={{ width: `${candidate.keyword_score}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] font-medium text-[var(--text-secondary)] mb-1">
            <span>Experience Score</span>
            <span className="text-[var(--text-heading)]">{candidate.experience_score}%</span>
          </div>
          <div className="w-full h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
              style={{ width: `${candidate.experience_score}%` }}
            />
          </div>
        </div>
      </div>

      {/* Matching Skills Tags */}
      <div>
        <span className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
          Matched Skills ({candidate.matching_skills.length}):
        </span>
        <div className="flex flex-wrap gap-1.5">
          {candidate.matching_skills.slice(0, 5).map((skill, i) => (
            <Badge key={i} variant="purple" size="sm">
              {skill}
            </Badge>
          ))}
          {candidate.matching_skills.length > 5 && (
            <span className="text-[10px] font-medium text-[var(--text-muted)] self-center">
              +{candidate.matching_skills.length - 5} more
            </span>
          )}
        </div>
      </div>

      {/* Summary Snippet */}
      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed italic bg-[var(--bg-surface)] p-2.5 rounded-lg border border-[var(--border-color)]">
        "{candidate.summary}"
      </p>

      {/* Footer Action */}
      <button
        onClick={() => onOpenDetail(candidate)}
        className="w-full py-2.5 rounded-xl bg-[var(--bg-elevated)] hover:bg-indigo-600/90 text-[var(--text-heading)] hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all group-hover:shadow-lg group-hover:shadow-indigo-500/10"
      >
        <span>View Full Candidate Analysis</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
