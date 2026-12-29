import React, { useState } from 'react';
import { X, Copy, Check, Link2 } from 'lucide-react';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { buildCitations } from '../utils/viewerHelpers';

const CITATION_TABS = [
  { id: 'apa', label: 'APA' },
  { id: 'chicago', label: 'Chicago' },
  { id: 'bibtex', label: 'BibTeX' },
];

export function CitationModal({ isOpen, story, activeBeat, activeLang = 'en', onClose }) {
  const [format, setFormat] = useState('apa');
  const { copied, copy } = useCopyFeedback(1800);

  if (!isOpen || !story) return null;

  const citations = buildCitations(story, activeBeat, activeLang);
  const activeText = citations[format] || citations.apa;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cite this exhibition"
      className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
    >
      <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
          <h2 className="text-sm font-semibold text-slate-900">Cite this Exhibition</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close citation dialog"
            className="p-1 rounded text-slate-600 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Citation format">
            {CITATION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={format === tab.id}
                onClick={() => setFormat(tab.id)}
                className={`px-3 py-1 rounded-md text-xs font-semibold border transition-colors ${
                  format === tab.id
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <pre className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap break-words select-all">
            {activeText}
          </pre>

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 truncate">
              <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{citations.permalink}</span>
            </span>
            <button
              type="button"
              onClick={() => copy(activeText)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Citation'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
