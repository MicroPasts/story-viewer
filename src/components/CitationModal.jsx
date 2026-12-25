import React, { useState } from 'react';
import { X, Copy, Check, Link2 } from 'lucide-react';
import { localize } from '../schema/storyManifest';

export function CitationModal({ isOpen, story, activeBeat, activeLang = 'en', onClose }) {
  const [format, setFormat] = useState('apa'); // 'apa' | 'chicago' | 'bibtex'
  const [copied, setCopied] = useState(false);

  if (!isOpen || !story) return null;

  const title = localize(story.title, activeLang) || 'Untitled Exhibition';
  const beatTitle = activeBeat ? localize(activeBeat.title, activeLang) : '';
  const author = story.author || story.institution || 'MicroPasts Contributors';
  const institution = story.institution || 'Digital Heritage Archive';
  const year = new Date().getFullYear();
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://micropasts.org';
  const permalink = activeBeat
    ? `${baseUrl}#beat=${encodeURIComponent(activeBeat.id)}`
    : baseUrl;

  const citations = {
    apa: `${author}. (${year}). ${beatTitle ? `${beatTitle}. In ` : ''}${title}. ${institution}. ${permalink}`,
    chicago: `${author}. "${beatTitle || title}." In ${title}. ${institution}, ${year}. ${permalink}.`,
    bibtex: `@misc{${(story.id || 'exhibition').replace(/[^a-zA-Z0-9_-]/g, '_')}_${year},
  author = {${author}},
  title = {${beatTitle ? `${beatTitle} — ${title}` : title}},
  howpublished = {${institution}},
  year = {${year}},
  url = {${permalink}}
}`,
  };

  const activeText = citations[format] || citations.apa;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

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
            {[
              { id: 'apa', label: 'APA' },
              { id: 'chicago', label: 'Chicago' },
              { id: 'bibtex', label: 'BibTeX' },
            ].map((tab) => (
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
              <span className="truncate">{permalink}</span>
            </span>
            <button
              type="button"
              onClick={handleCopy}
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
