import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  UploadCloud, 
  FileText, 
  Award, 
  TrendingUp, 
  Users, 
  Download, 
  RefreshCw,
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { SampleJdSelector, SAMPLE_JDS } from '../components/dashboard/SampleJdSelector';
import { UploadZone } from '../components/dashboard/UploadZone';
import { CandidateCard } from '../components/dashboard/CandidateCard';
import { CandidateDetailModal } from '../components/dashboard/CandidateDetailModal';
import { SkeletonCard } from '../components/common/SkeletonLoader';
import type { ScreeningSession, CandidateResult } from '../types';
import { screeningService } from '../services/screeningService';

export const DashboardPage: React.FC = () => {
  const [jobTitle, setJobTitle] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [files, setFiles] = useState<File[]>([]);
  const [rawTexts, setRawTexts] = useState<string[]>([]);

  const [isScreening, setIsScreening] = useState<boolean>(false);
  const [sessionResult, setSessionResult] = useState<ScreeningSession | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleSelectSampleJd = (sample: typeof SAMPLE_JDS[0]) => {
    setJobTitle(sample.title);
    setJobDescription(sample.description);
  };

  const handleRunScreening = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim() || !jobDescription.trim()) {
      setError('Please provide both a Job Title and Job Description.');
      return;
    }

    if (files.length === 0 && rawTexts.length === 0) {
      setError('Please upload at least one resume file or paste resume text.');
      return;
    }

    setIsScreening(true);
    setError('');

    const formData = new FormData();
    formData.append('job_title', jobTitle.trim());
    formData.append('job_description', jobDescription.trim());

    files.forEach((f) => formData.append('resumes', f));
    rawTexts.forEach((t) => formData.append('resume_texts', t));

    try {
      const result = await screeningService.analyzeResumes(formData);
      setSessionResult(result);

      if (result.top_score >= 80) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to complete resume screening. Please try again.');
    } finally {
      setIsScreening(false);
    }
  };

  const handleExport = async (format: 'csv' | 'json') => {
    if (!sessionResult) return;
    try {
      const blob = await screeningService.exportReport(sessionResult.id, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ScreenAI_Report_${sessionResult.id}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export report.');
    }
  };

  const handleReset = () => {
    setSessionResult(null);
    setFiles([]);
    setRawTexts([]);
    setError('');
  };

  return (
    <AppLayout pageTitle="AI Resume Screener">
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-color)]">
          <div>
            <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">
              Screen & Rank Candidates
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Upload job descriptions and candidate resumes to analyze technical skills, experience fit, and TF-IDF similarity.
            </p>
          </div>

          {sessionResult && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleExport('csv')}
                className="px-4 py-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--hover-bg)] border border-[var(--border-color)] text-[var(--text-heading)] text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-indigo-400" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New Screening</span>
              </button>
            </div>
          )}
        </div>

        {/* Input Form & Setup View */}
        {!sessionResult && (
          <form onSubmit={handleRunScreening} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column: Job Description & Samples */}
              <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-5">
                <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  Step 1: Job Description
                </h3>

                <SampleJdSelector onSelect={handleSelectSampleJd} />

                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Full Stack Engineer"
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Job Description & Requirements *</label>
                  <textarea
                    required
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste job description requirements, technical skills, and experience criteria..."
                    rows={8}
                    className="w-full p-4 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors leading-relaxed"
                  />
                </div>
              </div>

              {/* Right Column: Resume Upload Zone */}
              <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-5 flex flex-col justify-between">
                <div className="space-y-5">
                  <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
                    <UploadCloud className="w-4 h-4 text-purple-400" />
                    Step 2: Candidate Resumes
                  </h3>

                  <UploadZone
                    files={files}
                    onFilesChange={setFiles}
                    rawTextResumes={rawTexts}
                    onRawTextsChange={setRawTexts}
                  />
                </div>

                {/* Submit Trigger */}
                <div className="pt-4 border-t border-[var(--border-color)]">
                  <button
                    type="submit"
                    disabled={isScreening || (!files.length && !rawTexts.length)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 disabled:opacity-50 text-white text-sm font-bold shadow-xl shadow-indigo-500/25 transition-all flex items-center justify-center gap-2"
                  >
                    {isScreening ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Evaluating Candidates...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Run AI Candidate Screening</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Loading Skeletons State */}
        {isScreening && (
          <div className="space-y-6 pt-4">
            <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs flex items-center gap-3 animate-pulse">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
              <span>Analyzing TF-IDF contextual similarity, extracting skills, and computing candidate rankings...</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        )}

        {/* Screening Results Dashboard View */}
        {sessionResult && !isScreening && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl glass-card border border-[var(--border-color)] space-y-1">
                <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                  <span>Candidates Screened</span>
                  <Users className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-display font-extrabold text-[var(--text-heading)]">{sessionResult.candidate_count}</div>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-[var(--border-color)] space-y-1">
                <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                  <span>Top Candidate Score</span>
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-display font-extrabold text-amber-300">{sessionResult.top_score}%</div>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-[var(--border-color)] space-y-1">
                <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                  <span>Average Match Score</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-display font-extrabold text-emerald-400">{sessionResult.average_score}%</div>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-[var(--border-color)] space-y-1">
                <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                  <span>Session Title</span>
                  <BarChart3 className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-xs font-semibold text-[var(--text-heading)] truncate mt-1">{sessionResult.job_title}</div>
              </div>
            </div>

            {/* Candidate Cards Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Ranked Candidate Results</h3>
                <span className="text-xs text-[var(--text-secondary)]">Sorted by Fit Score</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sessionResult.candidates?.map((candidate, idx) => (
                  <CandidateCard
                    key={candidate.id || idx}
                    candidate={candidate}
                    rank={idx + 1}
                    onOpenDetail={(c) => setSelectedCandidate(c)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Candidate Deep Dive Modal */}
      <CandidateDetailModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </AppLayout>
  );
};
