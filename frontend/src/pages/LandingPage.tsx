import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Target, 
  BarChart2, 
  Moon,
  Sun
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { Badge } from '../components/common/Badge';

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Demo interactive state on landing page
  const [demoActive, setDemoActive] = useState<boolean>(false);
  const [demoResult, setDemoResult] = useState<any>(null);

  const handleRunDemo = () => {
    setDemoActive(true);
    setTimeout(() => {
      setDemoResult({
        candidateName: 'Alex Rivera',
        fitScore: 92.5,
        keywordScore: 95.0,
        experienceScore: 90.0,
        matchingSkills: ['Python', 'React', 'TypeScript', 'Flask', 'Docker', 'SQL'],
        missingSkills: ['Kubernetes'],
        summary: 'Alex Rivera is a Top Tier Candidate with 92.5% overall fit score. Demonstrates strong technical alignment for Senior Full Stack role.'
      });
      setDemoActive(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Top Header Navbar */}
      <nav className="h-20 border-b border-[var(--border-color)] bg-[var(--navbar-bg)] backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-[var(--text-heading)]">
              Screen<span className="text-indigo-400">AI</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Features</a>
            <a href="#demo" className="hover:text-[var(--text-primary)] transition-colors">Interactive Demo</a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--hover-bg)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
            </button>

            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 overflow-hidden bg-grid-pattern">
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Next-Gen Recruiter Intelligence Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-display font-extrabold text-[var(--text-heading)] tracking-tight leading-[1.15]"
          >
            Screen Hundreds of Resumes in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Seconds with AI Precision</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
          >
            Instantly score candidate fit, uncover hidden skill gaps, match technical keywords, and generate recruiter reports with our TF-IDF & NLP screening engine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 text-white text-base font-bold shadow-2xl shadow-indigo-500/30 transition-all flex items-center justify-center gap-3 group"
            >
              <span>Start Screening Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#demo"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[var(--bg-surface)] hover:bg-[var(--hover-bg)] border border-[var(--border-color)] text-[var(--text-secondary)] text-base font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5 text-amber-400" />
              <span>Try Interactive Demo</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 px-6 bg-[var(--bg-surface)] border-y border-[var(--border-color)]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <Badge variant="purple" size="md">Interactive Sandbox</Badge>
            <h2 className="text-3xl font-display font-bold text-[var(--text-heading)]">Experience ScreenAI Live</h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
              Test how ScreenAI matches a sample job description against a candidate resume.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-3xl glass-card border border-[var(--border-color)]">
            {/* Left: Inputs */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1">Target Job Description</label>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-secondary)] leading-relaxed h-32 overflow-y-auto">
                  Senior Full Stack Engineer (Python, React, TypeScript, Flask, SQL, Docker, 4+ yrs experience)
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1">Candidate Resume (Alex Rivera)</label>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs text-[var(--text-secondary)] leading-relaxed h-32 overflow-y-auto">
                  Alex Rivera — 5 years building scalable web services with Python, Flask, React, TypeScript, SQL databases, and Docker pipelines.
                </div>
              </div>

              <button
                onClick={handleRunDemo}
                disabled={demoActive}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                {demoActive ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Analyzing Resume...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Run AI Screening Demo</span>
                  </>
                )}
              </button>
            </div>

            {/* Right: Output */}
            <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex flex-col justify-between">
              {demoResult ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-lg text-[var(--text-heading)]">{demoResult.candidateName}</h4>
                      <span className="text-xs text-[var(--text-secondary)]">Senior Full Stack Match</span>
                    </div>
                    <Badge variant="success" size="md">{demoResult.fitScore}% Match</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
                    <div>
                      <span className="text-[10px] text-[var(--text-secondary)] block">Keyword Score</span>
                      <span className="text-sm font-bold text-indigo-400">{demoResult.keywordScore}%</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[var(--text-secondary)] block">Experience Score</span>
                      <span className="text-sm font-bold text-emerald-400">{demoResult.experienceScore}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] block mb-1.5">Matched Skills:</span>
                    <div className="flex flex-wrap gap-1">
                      {demoResult.matchingSkills.map((s: string, i: number) => (
                        <Badge key={i} variant="purple" size="sm">{s}</Badge>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] italic bg-[var(--bg-surface)] p-3 rounded-lg border border-[var(--border-color)]">
                    "{demoResult.summary}"
                  </p>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--text-muted)] space-y-2">
                  <Target className="w-10 h-10 text-[var(--text-muted)] animate-pulse" />
                  <p className="text-xs">Click "Run AI Screening Demo" to see live fit calculation.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <Badge variant="purple" size="md">Built for Enterprise Recruiters</Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[var(--text-heading)] tracking-tight">
            Everything You Need to Hire Top Talent Faster
          </h2>
          <p className="text-[var(--text-secondary)] text-sm">
            Designed for talent acquisition teams, hiring managers, and staffing agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-4 hover:border-indigo-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">TF-IDF Similarity Scoring</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Vectorized natural language comparison measures contextual alignment between job requirements and resume experience.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-4 hover:border-purple-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Skill Gap & Missing Keywords</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Automatically pinpoints missing required technical skills, certifications, and experience red flags per applicant.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-[var(--border-color)] space-y-4 hover:border-emerald-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Persistent Screening History</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Store past screening runs securely in your account database. Re-examine candidate scores and export CSV/JSON reports.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="mt-auto border-t border-[var(--border-color)] bg-[var(--bg-primary)] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="font-bold text-[var(--text-secondary)] font-display">ScreenAI</span>
            <span>© 2026 ScreenAI Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/login" className="hover:text-[var(--text-primary)] transition-colors">Sign In</Link>
            <Link to="/register" className="hover:text-[var(--text-primary)] transition-colors">Register Account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
