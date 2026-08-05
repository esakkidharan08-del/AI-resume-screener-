import React from 'react';
import { Sparkles } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';

export const HowItWorksPage: React.FC = () => {
  return (
    <AppLayout pageTitle="How It Works">
      <div className="max-w-4xl space-y-8">
        <div className="pb-4 border-b border-[var(--border-color)]">
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">
            How ScreenAI Evaluates Resumes
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Understanding our TF-IDF similarity algorithm, keyword matching engine, and candidate fit scoring methodology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold font-display text-base">
              01
            </div>
            <h3 className="font-display font-bold text-base text-[var(--text-heading)]">TF-IDF Vector Analysis</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              We tokenize and compute Term Frequency-Inverse Document Frequency matrices comparing job description requirements against resume text context.
            </p>
          </div>

          <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold font-display text-base">
              02
            </div>
            <h3 className="font-display font-bold text-base text-[var(--text-heading)]">Skill Coverage & Gaps</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Extracts technical skill requirements (languages, frameworks, tools, databases) and identifies missing qualifications per candidate.
            </p>
          </div>

          <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold font-display text-base">
              03
            </div>
            <h3 className="font-display font-bold text-base text-[var(--text-heading)]">Weighted Fit Score</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Combines Keyword Coverage (45%), Contextual Vector Similarity (35%), and Years of Experience Match (20%) into a unified 0-100 fit score.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-4">
          <h3 className="font-display font-bold text-lg text-[var(--text-heading)] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Fit Score Classification Scale
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="font-bold">80.0% – 100% (Top Tier)</span>
              <span>Highly Recommended for Immediate Interview</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <span className="font-bold">60.0% – 79.9% (Strong Contender)</span>
              <span>Recommended for Technical Phone Screen</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <span className="font-bold">0.0% – 59.9% (Skill Gaps)</span>
              <span>Review Carefully for Missing Job Requirements</span>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
