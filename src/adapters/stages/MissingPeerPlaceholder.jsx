import React from 'react';
import { Package, ExternalLink } from 'lucide-react';

export function MissingPeerPlaceholder({ packageName, label, beat, viewState }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-lg w-full rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0">
            <Package className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold">
              Optional Peer Package Not Installed
            </p>
            <h3 className="text-base font-semibold text-slate-900 truncate">
              {label} · <code className="font-mono text-xs text-slate-700">{packageName}</code>
            </h3>
          </div>
        </div>

        {beat.caption && (
          <p className="text-sm text-slate-700 leading-relaxed">{beat.caption}</p>
        )}

        <div className="rounded-md bg-slate-900 text-teal-300 p-3 text-xs font-mono overflow-x-auto">
          npm install {packageName}
        </div>

        {viewState && Object.keys(viewState).length > 0 && (
          <details className="text-xs">
            <summary className="cursor-pointer font-mono text-slate-700 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded">
              Saved Beat ViewState
            </summary>
            <pre className="mt-2 p-2.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] overflow-x-auto">
              {JSON.stringify(viewState, null, 2)}
            </pre>
          </details>
        )}

        {beat.sourceUrl && (
          <a
            href={beat.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-900 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
          >
            Open source resource <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
