import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

interface UploadZoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  rawTextResumes: string[];
  onRawTextsChange: (texts: string[]) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({
  files,
  onFilesChange,
  rawTextResumes,
  onRawTextsChange
}) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase();
      return ['pdf', 'docx', 'txt'].includes(ext || '');
    });
    onFilesChange([...files, ...validFiles]);
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  const handleAddPastedResume = () => {
    if (pastedText.trim()) {
      onRawTextsChange([...rawTextResumes, pastedText.trim()]);
      setPastedText('');
    }
  };

  const removePastedResume = (index: number) => {
    onRawTextsChange(rawTextResumes.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex items-center gap-2 border-b border-[var(--border-color)] pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 ${
            activeTab === 'upload'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Upload Files (.pdf, .docx, .txt)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('paste')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 ${
            activeTab === 'paste'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Paste Resume Text</span>
        </button>
      </div>

      {activeTab === 'upload' ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`p-8 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-indigo-500 bg-indigo-500/10 scale-[0.99]'
              : 'border-[var(--border-color)] hover:border-indigo-500 bg-[var(--bg-surface)] hover:bg-[var(--hover-bg)]'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            multiple
            accept=".pdf,.docx,.txt"
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-400 mx-auto flex items-center justify-center mb-3">
            <UploadCloud className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-[var(--text-heading)] mb-1">
            Drag & drop resumes here, or <span className="text-indigo-400">browse files</span>
          </h4>
          <p className="text-xs text-[var(--text-muted)]">Supports PDF, DOCX, and TXT (Batch screening enabled)</p>
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste candidate resume plain text here..."
            rows={5}
            className="w-full p-4 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] text-xs focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
          <button
            type="button"
            onClick={handleAddPastedResume}
            disabled={!pastedText.trim()}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
          >
            Add Resume Text
          </button>
        </div>
      )}

      {/* Selected Files & Pastes List */}
      {(files.length > 0 || rawTextResumes.length > 0) && (
        <div className="space-y-2 pt-2">
          <div className="text-xs font-semibold text-[var(--text-secondary)]">
            Selected Resumes ({files.length + rawTextResumes.length}):
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-[var(--text-secondary)] font-medium truncate">{file.name}</span>
                  <span className="text-[10px] text-[var(--text-muted)] shrink-0">
                    ({(file.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-[var(--text-muted)] hover:text-rose-400 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {rawTextResumes.map((text, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="text-[var(--text-secondary)] font-medium truncate">
                    Pasted Resume #{idx + 1} ({text.length} chars)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removePastedResume(idx)}
                  className="text-[var(--text-muted)] hover:text-rose-400 p-1"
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
