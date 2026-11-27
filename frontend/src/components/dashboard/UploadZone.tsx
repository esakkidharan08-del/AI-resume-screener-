import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, AlertTriangle } from 'lucide-react';

interface UploadZoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  rawTextResumes: string[];
  onRawTextsChange: (texts: string[]) => void;
}

const ACCEPTED = ['pdf', 'docx', 'txt'];

export const UploadZone: React.FC<UploadZoneProps> = ({
  files,
  onFilesChange,
  rawTextResumes,
  onRawTextsChange,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [rejected, setRejected] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) addFiles(Array.from(e.dataTransfer.files));
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFiles(Array.from(e.target.files));
    e.target.value = '';
  };

  const addFiles = (newFiles: File[]) => {
    const valid: File[] = [];
    const bad: string[] = [];
    newFiles.forEach((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase() || '';
      if (ACCEPTED.includes(ext)) valid.push(f);
      else bad.push(f.name);
    });
    setRejected(bad);
    if (valid.length) onFilesChange([...files, ...valid]);
  };

  const removeFile = (index: number) => onFilesChange(files.filter((_, i) => i !== index));

  const handleAddPastedResume = () => {
    if (pastedText.trim()) {
      onRawTextsChange([...rawTextResumes, pastedText.trim()]);
      setPastedText('');
    }
  };
  const removePastedResume = (index: number) => onRawTextsChange(rawTextResumes.filter((_, i) => i !== index));

  const openPicker = () => fileInputRef.current?.click();
  const total = files.length + rawTextResumes.length;

  return (
    <div className="space-y-4">
      {/* Mode switcher */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-2" role="tablist" aria-label="Resume input method">
        {(['upload', 'paste'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 focus-ring ${
              activeTab === tab
                ? 'bg-[var(--accent-glow)] text-[var(--accent)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)]'
            }`}
          >
            {tab === 'upload' ? <UploadCloud className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            <span>{tab === 'upload' ? 'Upload files' : 'Paste text'}</span>
          </button>
        ))}
      </div>

      {activeTab === 'upload' ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload resumes. Drag and drop files here, or press Enter to browse. Accepts PDF, DOCX and TXT."
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openPicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openPicker();
            }
          }}
          className={`p-8 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all duration-200 focus-ring outline-offset-4 ${
            isDragging
              ? 'bg-[var(--accent-glow)] scale-[0.99] shadow-[0_0_0_4px_var(--accent-glow)]'
              : 'bg-[var(--bg-surface)] hover:bg-[var(--hover-bg)]'
          }`}
          style={{ borderColor: isDragging ? 'var(--accent-ring)' : 'var(--border-strong)' }}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            multiple
            accept=".pdf,.docx,.txt"
            className="hidden"
            tabIndex={-1}
          />
          <div
            className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-3 text-white"
            style={{ background: 'var(--grad-primary)' }}
          >
            <UploadCloud className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-[var(--text-heading)] mb-1">
            Drop resumes here, or <span style={{ color: 'var(--accent)' }}>browse files</span>
          </h4>
          <p className="text-xs text-[var(--text-muted)]">PDF, DOCX or TXT. Batch screening supported.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste a candidate's resume text here..."
            rows={5}
            aria-label="Resume text"
            className="input p-4 text-xs leading-relaxed"
          />
          <button
            type="button"
            onClick={handleAddPastedResume}
            disabled={!pastedText.trim()}
            className="btn btn-secondary px-4 py-2 text-xs focus-ring"
          >
            Add resume text
          </button>
        </div>
      )}

      {/* Rejected-file validation feedback */}
      {rejected.length > 0 && (
        <div className="flex items-start gap-2 text-xs rounded-lg px-3 py-2 chip-warn">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Skipped {rejected.length} unsupported {rejected.length === 1 ? 'file' : 'files'} ({rejected.join(', ')}). Use PDF, DOCX or TXT.
          </span>
        </div>
      )}

      {/* Selected resumes */}
      {total > 0 && (
        <div className="space-y-2 pt-1">
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            Selected resumes (<span className="font-mono">{total}</span>)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {files.map((file, idx) => (
              <div key={`f-${idx}`} className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="text-[var(--text-primary)] font-medium truncate">{file.name}</span>
                  <span className="text-[10px] text-[var(--text-muted)] font-mono shrink-0">{(file.size / 1024).toFixed(0)}KB</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="btn btn-ghost p-1 rounded-md focus-ring hover:text-[var(--bad-text)]"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {rawTextResumes.map((text, idx) => (
              <div key={`t-${idx}`} className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-violet)' }} />
                  <span className="text-[var(--text-primary)] font-medium truncate">
                    Pasted resume #{idx + 1}
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)] font-mono shrink-0">{text.length} chars</span>
                </div>
                <button
                  type="button"
                  onClick={() => removePastedResume(idx)}
                  className="btn btn-ghost p-1 rounded-md focus-ring hover:text-[var(--bad-text)]"
                  aria-label={`Remove pasted resume ${idx + 1}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
