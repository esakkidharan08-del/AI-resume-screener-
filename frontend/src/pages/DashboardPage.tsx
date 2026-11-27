import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Search,
  FileText,
  UploadCloud,
  Award,
  TrendingUp,
  Users,
  Download,
  RefreshCw,
  AlertCircle,
  ScanLine,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AppLayout } from '../components/layout/AppLayout';
import { SampleJdSelector, SAMPLE_JDS } from '../components/dashboard/SampleJdSelector';
import { UploadZone } from '../components/dashboard/UploadZone';
import { CandidateCard } from '../components/dashboard/CandidateCard';
import { CandidateDetailModal } from '../components/dashboard/CandidateDetailModal';
import { SkeletonCard } from '../components/common/SkeletonLoader';
import { scoreTier } from '../components/common/ScoreGauge';
import type { ScreeningSession, CandidateResult } from '../types';
import { screeningService } from '../services/screeningService';

type SortKey = 'fit_score' | 'keyword_score' | 'experience_score' | 'candidate_name';
type FilterKey = 'all' | 'strong' | 'partial' | 'weak';

export const DashboardPage: React.FC = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [rawTexts, setRawTexts] = useState<string[]>([]);

  const [isScreening, setIsScreening] = useState(false);
  const [sessionResult, setSessionResult] = useState<ScreeningSession | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(null);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('fit_score');
  const [filter, setFilter] = useState<FilterKey>('all');

  const JD_MAX = 5000;

  const handleSelectSampleJd = (sample: typeof SAMPLE_JDS[0]) => {
    setJobTitle(sample.title);
    setJobDescription(sample.description);
  };

  const handleRunScreening = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim() || !jobDescription.trim()) {
      setError('Please provide both a job title and a job description.');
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
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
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
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to export report.');
    }
  };

  const handleReset = () => {
    setSessionResult(null);
    setFiles([]);
    setRawTexts([]);
    setError('');
    setSearch('');
    setFilter('all');
    setSortKey('fit_score');
  };

  // Rank is fixed by fit score; display list is filtered/sorted on top of it.
  const rankMap = useMemo(() => {
    const map = new Map<CandidateResult, number>();
    const byFit = [...(sessionResult?.candidates || [])].sort((a, b) => b.fit_score - a.fit_score);
    byFit.forEach((c, i) => map.set(c, i + 1));
    return map;
  }, [sessionResult]);

  const visibleCandidates = useMemo(() => {
    let list = [...(sessionResult?.candidates || [])];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.candidate_name.toLowerCase().includes(q));
    }
    if (filter !== 'all') {
      list = list.filter((c) => {
        if (filter === 'strong') return c.fit_score >= 80;
        if (filter === 'partial') return c.fit_score >= 60 && c.fit_score < 80;
        return c.fit_score < 60;
      });
    }
    list.sort((a, b) =>
      sortKey === 'candidate_name'
        ? a.candidate_name.localeCompare(b.candidate_name)
        : (b[sortKey] as number) - (a[sortKey] as number)
    );
    return list;
  }, [sessionResult, search, filter, sortKey]);

  const chartData = useMemo(
    () =>
      [...(sessionResult?.candidates || [])]
        .sort((a, b) => b.fit_score - a.fit_score)
        .map((c) => ({ name: c.candidate_name, value: c.fit_score, tone: scoreTier(c.fit_score).tone })),
    [sessionResult]
  );

  return (
    <AppLayout pageTitle="AI Resume Screener">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-color)]">
          <div>
            <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">Screen and rank candidates</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-xl">
              Paste a job description, add resumes, and get fit scores, skill gaps, and an exportable report.
            </p>
          </div>

          {sessionResult && (
            <div className="flex items-center gap-2">
              <button onClick={() => handleExport('csv')} className="btn btn-secondary px-4 py-2 text-xs focus-ring">
                <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>CSV</span>
              </button>
              <button onClick={() => handleExport('json')} className="btn btn-secondary px-4 py-2 text-xs focus-ring">
                <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>JSON</span>
              </button>
              <button onClick={handleReset} className="btn btn-primary px-4 py-2 text-xs focus-ring">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New screening</span>
              </button>
            </div>
          )}
        </div>

        {/* Setup */}
        {!sessionResult && (
          <form onSubmit={handleRunScreening} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl chip-bad text-xs flex items-center gap-2.5" role="alert">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Job description */}
              <div className="card p-6 space-y-5">
                <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
                  <FileText className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  Step 1: Job description
                </h3>

                <SampleJdSelector onSelect={handleSelectSampleJd} />

                <div>
                  <label htmlFor="jobTitle" className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">Job title *</label>
                  <input
                    id="jobTitle"
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Full Stack Engineer"
                    className="input px-4 py-2.5 text-xs"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="jobDesc" className="text-xs font-semibold text-[var(--text-secondary)]">Requirements *</label>
                    <span className={`text-[10px] font-mono ${jobDescription.length > JD_MAX ? 'text-[var(--bad-text)]' : 'text-[var(--text-muted)]'}`}>
                      {jobDescription.length}/{JD_MAX}
                    </span>
                  </div>
                  <textarea
                    id="jobDesc"
                    required
                    maxLength={JD_MAX}
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the required skills, tools, and experience criteria..."
                    rows={8}
                    className="input p-4 text-xs leading-relaxed"
                  />
                </div>
              </div>

              {/* Resumes */}
              <div className="card p-6 space-y-5 flex flex-col justify-between">
                <div className="space-y-5">
                  <h3 className="font-display font-bold text-base text-[var(--text-heading)] flex items-center gap-2">
                    <UploadCloud className="w-4 h-4" style={{ color: 'var(--brand-violet)' }} />
                    Step 2: Candidate resumes
                  </h3>
                  <UploadZone files={files} onFilesChange={setFiles} rawTextResumes={rawTexts} onRawTextsChange={setRawTexts} />
                </div>

                <div className="pt-4 border-t border-[var(--border-color)]">
                  <button type="submit" disabled={isScreening || (!files.length && !rawTexts.length)} className="btn btn-primary w-full py-4 text-sm focus-ring">
                    {isScreening ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Evaluating candidates...</span>
                      </>
                    ) : (
                      <>
                        <ScanLine className="w-4 h-4" />
                        <span>Run screening</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Loading */}
        {isScreening && (
          <div className="space-y-6 pt-2">
            <div className="p-4 rounded-xl chip-info text-xs flex items-center gap-3">
              <ScanLine className="w-4 h-4 shrink-0 animate-pulse" />
              <span>Computing TF-IDF similarity, extracting skills, and ranking candidates...</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        )}

        {/* Results */}
        {sessionResult && !isScreening && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Metric tiles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Candidates', value: sessionResult.candidate_count, icon: Users, tone: 'var(--accent)' },
                { label: 'Top score', value: `${sessionResult.top_score}`, icon: Award, tone: 'var(--warn-text)' },
                { label: 'Average score', value: `${sessionResult.average_score}`, icon: TrendingUp, tone: 'var(--ok-text)' },
              ].map((m) => (
                <div key={m.label} className="card p-5 space-y-1">
                  <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                    <span>{m.label}</span>
                    <m.icon className="w-4 h-4" style={{ color: m.tone }} />
                  </div>
                  <div className="text-2xl font-display font-extrabold font-mono text-[var(--text-heading)]">{m.value}</div>
                </div>
              ))}
              <div className="card p-5 space-y-1">
                <div className="flex items-center justify-between text-[var(--text-secondary)] text-xs font-semibold">
                  <span>Role</span>
                  <FileText className="w-4 h-4" style={{ color: 'var(--brand-violet)' }} />
                </div>
                <div className="text-xs font-semibold text-[var(--text-heading)] truncate mt-2">{sessionResult.job_title}</div>
              </div>
            </div>

            {/* Comparison chart */}
            {chartData.length > 1 && (
              <div className="card p-6">
                <h3 className="font-display font-bold text-base text-[var(--text-heading)] mb-1">Fit score by candidate</h3>
                <p className="text-xs text-[var(--text-secondary)] mb-4">Ranked highest to lowest, colored by match tier.</p>
                <ResponsiveContainer width="100%" height={Math.max(150, chartData.length * 40)}>
                  <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 36, top: 0, bottom: 0 }}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" dataKey="name" width={120} tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      cursor={{ fill: 'var(--hover-bg)' }}
                      contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 12, fontSize: 12, color: 'var(--text-heading)' }}
                      formatter={(v: any) => [`${Number(v).toFixed(1)}%`, 'Fit']}
                    />
                    <Bar dataKey="value" radius={[4, 4, 4, 4]} background={{ fill: 'var(--bg-elevated)', radius: 4 } as any}>
                      {chartData.map((d, i) => (
                        <Cell key={i} fill={d.tone} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display font-bold text-lg text-[var(--text-heading)]">Ranked candidates</h3>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-[var(--text-icon)] absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name"
                    aria-label="Search candidates by name"
                    className="input pl-9 pr-3 py-2 text-xs w-40"
                  />
                </div>
                <select aria-label="Sort candidates" value={sortKey} onChange={(e) => setSortKey(e.target.value as SortKey)} className="input px-3 py-2 text-xs w-auto">
                  <option value="fit_score">Sort: Fit score</option>
                  <option value="keyword_score">Sort: Keyword</option>
                  <option value="experience_score">Sort: Experience</option>
                  <option value="candidate_name">Sort: Name</option>
                </select>
                <select aria-label="Filter candidates by tier" value={filter} onChange={(e) => setFilter(e.target.value as FilterKey)} className="input px-3 py-2 text-xs w-auto">
                  <option value="all">All tiers</option>
                  <option value="strong">Strong (80+)</option>
                  <option value="partial">Partial (60-79)</option>
                  <option value="weak">Weak (&lt;60)</option>
                </select>
              </div>
            </div>

            {/* Candidate grid */}
            {visibleCandidates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleCandidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id ?? candidate.candidate_name + candidate.filename}
                    candidate={candidate}
                    rank={rankMap.get(candidate) ?? 0}
                    onOpenDetail={setSelectedCandidate}
                  />
                ))}
              </div>
            ) : (
              <div className="card p-10 text-center space-y-2">
                <Search className="w-7 h-7 mx-auto text-[var(--text-muted)]" />
                <h4 className="text-sm font-semibold text-[var(--text-heading)]">No candidates match these filters</h4>
                <p className="text-xs text-[var(--text-muted)]">Clear the search or choose a different tier to see results.</p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <CandidateDetailModal candidate={selectedCandidate} onClose={() => setSelectedCandidate(null)} />
    </AppLayout>
  );
};
