import React from 'react';
import { AppLayout } from '../components/layout/AppLayout';

const STEPS = [
  {
    n: '01',
    title: 'TF-IDF vector similarity',
    body: 'The job description and each resume are tokenized into Term Frequency-Inverse Document Frequency vectors, then compared by cosine similarity to measure how closely the resume language tracks the role.',
    tone: 'var(--accent)',
  },
  {
    n: '02',
    title: 'Skill coverage and gaps',
    body: 'Known technical skills (languages, frameworks, tools, databases) are extracted from both sides. Matches and missing requirements are listed per candidate.',
    tone: 'var(--brand-violet)',
  },
  {
    n: '03',
    title: 'Experience match',
    body: 'Required years are read from the job description and compared against the resume, with a bump for matching seniority terms such as senior or lead.',
    tone: 'var(--ok-text)',
  },
];

const WEIGHTS = [
  { label: 'Keyword coverage', value: 45 },
  { label: 'TF-IDF similarity', value: 35 },
  { label: 'Experience match', value: 20 },
];

const SCALE = [
  { range: '80 - 100', tier: 'Strong match', note: 'Advance to a technical interview', cls: 'chip-ok' },
  { range: '60 - 79', tier: 'Partial match', note: 'Worth a phone screen', cls: 'chip-warn' },
  { range: '0 - 59', tier: 'Weak match', note: 'Review against missing requirements', cls: 'chip-bad' },
];

export const HowItWorksPage: React.FC = () => {
  return (
    <AppLayout pageTitle="How It Works">
      <div className="max-w-4xl space-y-10">
        <div className="pb-4 border-b border-[var(--border-color)]">
          <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">How the fit score is calculated</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Three signals, combined into one 0 to 100 score.</p>
        </div>

        <div className="space-y-4">
          {STEPS.map((s) => (
            <div key={s.n} className="card p-6 flex gap-5">
              <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center font-mono font-bold text-sm" style={{ background: 'var(--bg-elevated)', color: s.tone }}>
                {s.n}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-[var(--text-heading)]">{s.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-8 space-y-5">
          <div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Weighting</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1">How the three signals combine into the overall score.</p>
          </div>
          <div className="space-y-3">
            {WEIGHTS.map((w) => (
              <div key={w.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--text-secondary)] font-medium">{w.label}</span>
                  <span className="font-mono text-[var(--text-heading)]">{w.value}%</span>
                </div>
                <div className="w-full h-2 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${w.value}%`, background: 'var(--grad-arc)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-8 space-y-4">
          <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Score bands</h3>
          <div className="space-y-2.5 text-xs">
            {SCALE.map((s) => (
              <div key={s.range} className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 p-3 rounded-xl ${s.cls}`}>
                <span className="font-bold font-mono">{s.range}  ·  {s.tier}</span>
                <span>{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
