import React, { useEffect, useMemo, useState } from 'react';
import { History, Search, Download, Trash2, Eye, Users, AlertCircle } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { CandidateDetailModal } from '../components/dashboard/CandidateDetailModal';
import { Badge } from '../components/common/Badge';
import type { ScreeningSession, CandidateResult } from '../types';
import { screeningService } from '../services/screeningService';

type SortKey = 'recent' | 'top_score' | 'candidate_count';

export const HistoryPage: React.FC = () => {
  const [sessions, setSessions] = useState<ScreeningSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('recent');
  const [selectedSession, setSelectedSession] = useState<ScreeningSession | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      setSessions(await screeningService.getHistory());
    } catch (err) {
      setError('Failed to load screening history.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSession = async (sessionId: number) => {
    if (!window.confirm('Delete this screening record? This cannot be undone.')) return;
    try {
      await screeningService.deleteSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      if (selectedSession?.id === sessionId) setSelectedSession(null);
    } catch (err) {
      setError('Failed to delete screening record.');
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
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to export report.');
    }
  };

  const visible = useMemo(() => {
    let list = sessions.filter(
      (s) =>
        s.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    list = [...list].sort((a, b) => {
      if (sortKey === 'top_score') return b.top_score - a.top_score;
      if (sortKey === 'candidate_count') return b.candidate_count - a.candidate_count;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return list;
  }, [sessions, searchTerm, sortKey]);

  return (
    <AppLayout pageTitle="Screening History">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-color)]">
          <div>
            <h2 className="text-2xl font-display font-bold text-[var(--text-heading)] tracking-tight">Screening history</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Review and export past screening runs tied to your account.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-icon)] absolute left-3.5 top-3 pointer-events-none" />
              <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search by role" aria-label="Search history" className="input pl-10 pr-4 py-2.5 text-xs w-full sm:w-52" />
            </div>
            <select aria-label="Sort history" value={sortKey} onChange={(e) => setSortKey(e.target.value as SortKey)} className="input px-3 py-2.5 text-xs w-auto">
              <option value="recent">Most recent</option>
              <option value="top_score">Top score</option>
              <option value="candidate_count">Most candidates</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl chip-bad text-xs flex items-center gap-2.5" role="alert">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <SkeletonTable />
        ) : visible.length === 0 ? (
          <div className="card p-12 text-center space-y-4 my-8">
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-elevated)] text-[var(--text-secondary)] mx-auto flex items-center justify-center">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-base font-display font-bold text-[var(--text-heading)]">
              {sessions.length === 0 ? 'No screenings yet' : 'No results match your search'}
            </h3>
            <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
              {sessions.length === 0
                ? 'Run a screening from the dashboard and it will show up here.'
                : 'Try a different role name or clear the search.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
              <table className="w-full text-left text-xs text-[var(--text-secondary)]">
                <thead className="bg-[var(--bg-surface)] text-[var(--text-secondary)] font-semibold border-b border-[var(--border-color)] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Role</th>
                    <th className="p-4">Candidates</th>
                    <th className="p-4">Top</th>
                    <th className="p-4">Average</th>
                    <th className="p-4">Date</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {visible.map((session) => (
                    <tr key={session.id} className="hover:bg-[var(--hover-bg)] transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-[var(--text-primary)]">{session.job_title}</div>
                        <div className="text-[10px] text-[var(--text-secondary)]">{session.title}</div>
                      </td>
                      <td className="p-4">
                        <span className="flex items-center gap-1.5 font-medium font-mono">
                          <Users className="w-3.5 h-3.5 text-[var(--text-icon)]" />
                          {session.candidate_count}
                        </span>
                      </td>
                      <td className="p-4">
                        <Badge variant={session.top_score >= 80 ? 'success' : session.top_score >= 60 ? 'warning' : 'error'} size="sm" mono>{session.top_score}%</Badge>
                      </td>
                      <td className="p-4 font-medium font-mono">{session.average_score}%</td>
                      <td className="p-4 text-[11px] font-mono">{new Date(session.created_at).toLocaleDateString()}</td>
                      <td className="p-4 text-right whitespace-nowrap">
                        <button onClick={() => setSelectedSession(session)} className="btn btn-ghost p-1.5 rounded-lg focus-ring" style={{ color: 'var(--accent)' }} aria-label={`View candidates for ${session.job_title}`}>
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleExport(session.id, 'csv')} className="btn btn-ghost p-1.5 rounded-lg focus-ring ml-1" aria-label="Export CSV">
                          <Download className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteSession(session.id)} className="btn btn-ghost p-1.5 rounded-lg focus-ring ml-1 hover:text-[var(--bad-text)]" aria-label="Delete session">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedSession && (
              <div className="card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-[var(--text-heading)]">Candidates for {selectedSession.job_title}</h3>
                  <button onClick={() => setSelectedSession(null)} className="btn btn-ghost px-2 py-1 text-xs focus-ring">Close</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedSession.candidates?.map((cand, i) => (
                    <div key={cand.id || i} className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[var(--text-primary)]">{cand.candidate_name}</span>
                        <Badge variant={cand.fit_score >= 80 ? 'success' : cand.fit_score >= 60 ? 'warning' : 'error'} size="sm" mono>{cand.fit_score}%</Badge>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2">{cand.summary}</p>
                      <button onClick={() => setSelectedCandidate(cand)} className="btn btn-secondary w-full py-1.5 text-[11px] focus-ring">View details</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <CandidateDetailModal candidate={selectedCandidate} onClose={() => setSelectedCandidate(null)} />
    </AppLayout>
  );
};
