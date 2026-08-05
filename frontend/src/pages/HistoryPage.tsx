import React, { useState, useEffect } from 'react';
import { History, Search, Download, Trash2, Eye, Users, AlertCircle } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { CandidateDetailModal } from '../components/dashboard/CandidateDetailModal';
import { Badge } from '../components/common/Badge';
import type { ScreeningSession, CandidateResult } from '../types';
import { screeningService } from '../services/screeningService';

export const HistoryPage: React.FC = () => {
  const [sessions, setSessions] = useState<ScreeningSession[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSession, setSelectedSession] = useState<ScreeningSession | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await screeningService.getHistory();
      setSessions(data);
    } catch (err) {
      setError('Failed to load screening history.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSession = async (sessionId: number) => {
    if (!window.confirm('Are you sure you want to delete this screening record?')) return;
    try {
      await screeningService.deleteSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      if (selectedSession?.id === sessionId) setSelectedSession(null);
    } catch (err) {
      alert('Failed to delete screening record.');
    }
  };

  const handleExport = async (sessionId: number, format: 'csv' | 'json') => {
    try {
      const blob = await screeningService.exportReport(sessionId, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ScreenAI_Report_${sessionId}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export report.');
    }
  };

  const filteredSessions = sessions.filter(
    (s) =>
      s.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout pageTitle="Screening History">
      <div className="space-y-6">
        {/* Header & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-color)]">
          <div>
            <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">
              Screening History
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Review and export past candidate screening sessions tied to your account.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] text-xs focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <SkeletonTable />
        ) : filteredSessions.length === 0 ? (
          <div className="p-12 rounded-3xl glass-card border border-[var(--border-color)] text-center space-y-4 my-8">
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-elevated)] text-[var(--text-secondary)] mx-auto flex items-center justify-center">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-base font-display font-bold text-[var(--text-heading)]">No Screening History Found</h3>
            <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
              You haven't completed any candidate screenings yet. Run a screening from your dashboard to see records here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* History Sessions List */}
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
              <table className="w-full text-left text-xs text-[var(--text-secondary)]">
                <thead className="bg-[var(--bg-primary)] text-[var(--text-secondary)] font-semibold border-b border-[var(--border-color)] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Session Title</th>
                    <th className="p-4">Candidates</th>
                    <th className="p-4">Top Match</th>
                    <th className="p-4">Average Match</th>
                    <th className="p-4">Date</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {filteredSessions.map((session) => (
                    <tr key={session.id} className="hover:bg-[var(--hover-bg)] transition-colors">
                      <td className="p-4 font-semibold text-[var(--text-primary)] flex items-center gap-2">
                        <History className="w-4 h-4 text-indigo-400 shrink-0" />
                        <div>
                          <div className="font-bold">{session.job_title}</div>
                          <div className="text-[10px] text-[var(--text-secondary)]">{session.title}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Users className="w-3.5 h-3.5 text-[var(--text-icon)]" />
                          {session.candidate_count}
                        </span>
                      </td>
                      <td className="p-4">
                        <Badge variant={session.top_score >= 80 ? 'success' : 'warning'} size="sm">
                          {session.top_score}%
                        </Badge>
                      </td>
                      <td className="p-4 font-medium text-[var(--text-secondary)]">
                        {session.average_score}%
                      </td>
                      <td className="p-4 text-[var(--text-secondary)] text-[11px]">
                        {new Date(session.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setSelectedSession(session)}
                          className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors"
                          title="View Candidates"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleExport(session.id, 'csv')}
                          className="p-1.5 rounded-lg bg-[var(--bg-elevated)] hover:bg-[var(--hover-bg)] text-[var(--text-secondary)] transition-colors"
                          title="Export CSV"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSession(session.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          title="Delete Session"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Detailed View Modal for Selected Session Candidates */}
            {selectedSession && (
              <div className="p-6 rounded-3xl glass-card border border-[var(--border-color)] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-[var(--text-heading)]">
                    Candidates for "{selectedSession.job_title}"
                  </h3>
                  <button
                    onClick={() => setSelectedSession(null)}
                    className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Close Session View
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedSession.candidates?.map((cand, i) => (
                    <div key={cand.id || i} className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[var(--text-primary)]">{cand.candidate_name}</span>
                        <Badge variant="purple" size="sm">{cand.fit_score}%</Badge>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 italic">"{cand.summary}"</p>
                      <button
                        onClick={() => setSelectedCandidate(cand)}
                        className="w-full py-1.5 rounded-lg bg-[var(--bg-surface)] hover:bg-indigo-600 text-[var(--text-secondary)] hover:text-white text-[11px] font-semibold transition-colors mt-2"
                      >
                        Inspect Details
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <CandidateDetailModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </AppLayout>
  );
};
