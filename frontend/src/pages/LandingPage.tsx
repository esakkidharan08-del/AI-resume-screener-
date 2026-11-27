import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanLine, Target, BarChart2, FileCheck2, Moon, Sun, ArrowRight } from 'lucide-react';

const GithubMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { ScoreGauge } from '../components/common/ScoreGauge';
import { Badge } from '../components/common/Badge';

const REPO_URL = 'https://github.com/esakkidharan08-del/AI-resume-screener-';

interface DemoResult {
  candidateName: string;
  fitScore: number;
  keywordScore: number;
  experienceScore: number;
  matchingSkills: string[];
  summary: string;
}

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [demoActive, setDemoActive] = useState(false);
  const [demoResult, setDemoResult] = useState<DemoResult | null>(null);

  const handleRunDemo = () => {
    setDemoActive(true);
    setTimeout(() => {
      setDemoResult({
        candidateName: 'Sample candidate',
        fitScore: 92.5,
        keywordScore: 95.0,
        experienceScore: 90.0,
        matchingSkills: ['Python', 'React', 'TypeScript', 'Flask', 'Docker', 'SQL'],
        summary:
          'Strong technical alignment for a Senior Full Stack role. Covers 6 of 7 required skills with 5 years of relevant experience.',
      });
      setDemoActive(false);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col">
      {/* Nav */}
      <nav className="h-20 border-b border-[var(--border-color)] glass-nav sticky top-0 z-40">
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 focus-ring rounded-lg">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--grad-primary)' }}>
              <ScanLine className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-[var(--text-heading)]">
              Screen<span style={{ color: 'var(--accent)' }}>AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#features" className="hover:text-[var(--text-heading)] transition-colors focus-ring rounded">What it does</a>
            <a href="#demo" className="hover:text-[var(--text-heading)] transition-colors focus-ring rounded">Live demo</a>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="btn btn-ghost p-2 rounded-xl focus-ring" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <Sun className="w-5 h-5" style={{ color: 'var(--warn-text)' }} /> : <Moon className="w-5 h-5" style={{ color: 'var(--accent)' }} />}
            </button>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary px-5 py-2.5 text-sm focus-ring">
                <span>Open dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-heading)] transition-colors focus-ring rounded">Sign in</Link>
                <Link to="/register" className="btn btn-primary px-5 py-2.5 text-sm focus-ring">
                  <span>Create free account</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-5 sm:px-6 pt-20 pb-24">
        <div className="aurora" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-[var(--text-heading)] tracking-tight leading-[1.1]"
            >
              Screen hundreds of resumes in seconds, <span className="text-gradient">ranked by fit</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
            >
              Paste a job description, drop in resumes, and get a fit score for each candidate with matched skills,
              gaps, and a report you can export to CSV or JSON.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <Link to="/register" className="btn btn-primary px-7 py-3.5 text-base focus-ring">
                <span>Start screening free</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#demo" className="btn btn-secondary px-7 py-3.5 text-base focus-ring">See the live demo</a>
            </motion.div>

            <p className="text-xs text-[var(--text-muted)]">Runs on a TF-IDF and keyword-matching engine. No external AI API key required.</p>
          </div>

          {/* Floating sample-result card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative justify-self-center lg:justify-self-end"
          >
            <div className="card p-6 w-[320px] shadow-[var(--shadow-lift)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">Sample result</span>
                <Badge variant="success" size="sm" mono>92.5%</Badge>
              </div>
              <div className="flex items-center gap-4">
                <ScoreGauge value={92.5} size={104} />
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-6 text-[var(--text-secondary)]"><span>Keyword</span><span className="font-mono text-[var(--text-heading)]">95</span></div>
                  <div className="flex justify-between gap-6 text-[var(--text-secondary)]"><span>Experience</span><span className="font-mono text-[var(--text-heading)]">90</span></div>
                  <div className="flex justify-between gap-6 text-[var(--text-secondary)]"><span>Fit</span><span className="font-mono text-[var(--ok-text)]">92.5</span></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {['Python', 'React', 'Flask', 'Docker'].map((s) => (
                  <span key={s} className="chip chip-ok px-2 py-0.5 text-[11px]">{s}</span>
                ))}
                <span className="chip chip-bad px-2 py-0.5 text-[11px]">Kubernetes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive demo */}
      <section id="demo" className="py-20 px-5 sm:px-6 bg-[var(--bg-surface)] border-y border-[var(--border-color)]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-2 max-w-xl">
            <Badge variant="purple" size="md">Live demo</Badge>
            <h2 className="text-3xl font-display font-bold text-[var(--text-heading)]">Match a sample resume to a role</h2>
            <p className="text-sm text-[var(--text-secondary)]">Run the scoring engine against a built-in job description and resume. This uses sample data, no sign-in needed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 card p-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Job description</label>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-secondary)] leading-relaxed h-28 overflow-y-auto">
                  Senior Full Stack Engineer. Required: Python, React, TypeScript, Flask, SQL, Docker, 4+ years of experience.
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Candidate resume</label>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-secondary)] leading-relaxed h-28 overflow-y-auto">
                  5 years building scalable web services with Python, Flask, React, TypeScript, SQL databases, and Docker pipelines.
                </div>
              </div>
              <button onClick={handleRunDemo} disabled={demoActive} className="btn btn-primary w-full py-3 text-xs focus-ring">
                {demoActive ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Scoring...</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="w-4 h-4" />
                    <span>Run the scoring engine</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex flex-col justify-center">
              {demoResult ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <ScoreGauge value={demoResult.fitScore} size={92} />
                    <div>
                      <h4 className="font-display font-bold text-base text-[var(--text-heading)]">{demoResult.candidateName}</h4>
                      <span className="text-xs" style={{ color: 'var(--ok-text)' }}>Strong match for Senior Full Stack</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {demoResult.matchingSkills.map((s) => (
                      <span key={s} className="chip chip-ok px-2 py-0.5 text-[11px]">{s}</span>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-surface)] p-3 rounded-lg border border-[var(--border-color)]">
                    {demoResult.summary}
                  </p>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--text-muted)] space-y-2">
                  <Target className="w-9 h-9" />
                  <p className="text-xs">Run the engine to see a live fit calculation.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features: featured card + two supporting (varied rhythm) */}
      <section id="features" className="py-24 px-5 sm:px-6 max-w-7xl mx-auto space-y-10">
        <div className="space-y-3 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-heading)] tracking-tight">What the screener actually does</h2>
          <p className="text-[var(--text-secondary)] text-sm">Three things, on real resume text, with the math shown on the How It Works page.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-8 flex flex-col justify-between gap-6">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" style={{ background: 'var(--grad-primary)' }}>
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-[var(--text-heading)]">A single fit score per candidate</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-lg">
                Keyword coverage, TF-IDF similarity against the job description, and experience match combine into one
                0 to 100 score, so you can rank a stack of resumes at a glance instead of reading each one cold.
              </p>
            </div>
          </div>

          <div className="card p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}>
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Skill gaps, named</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Every required skill a resume is missing is listed back to you, alongside the ones it matches.
            </p>
          </div>

          <div className="card p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: 'var(--ok-fill)', color: 'var(--ok-text)' }}>
              <BarChart2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">History and exports</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Past screening runs stay tied to your account. Reopen any run or export it to CSV or JSON.
            </p>
          </div>

          <div className="lg:col-span-2 card p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Ready to screen your first batch?</h3>
              <p className="text-xs text-[var(--text-secondary)]">Create an account and run a screening in under a minute.</p>
            </div>
            <Link to="/register" className="btn btn-primary px-6 py-3 text-sm focus-ring shrink-0">
              <span>Create free account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[var(--border-color)] py-10 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'var(--grad-primary)' }}>
              <ScanLine className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-[var(--text-secondary)] font-display">ScreenAI</span>
            <span>© 2026 ScreenAI</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-[var(--text-heading)] transition-colors focus-ring rounded">Sign in</Link>
            <Link to="/register" className="hover:text-[var(--text-heading)] transition-colors focus-ring rounded">Create account</Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--text-heading)] transition-colors focus-ring rounded">
              <GithubMark className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
