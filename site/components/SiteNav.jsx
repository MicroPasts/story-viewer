import React from 'react';
import { BookOpen, ExternalLink, Layers, Play, Wrench } from 'lucide-react';

export const MICROPASTS_LOGO_URL =
  'https://micropasts.github.io/iiif-viewer/examples/images/MP_SOCIALMEDIA.webp';

export function SiteNav({ active = 'home', compact = false }) {
  const navItems = [
    { id: 'home', label: 'Overview', href: './index.html', icon: Layers },
    { id: 'demo', label: 'Full-Screen Demo', href: './demo.html', icon: Play },
    { id: 'docs', label: 'Documentation', href: './docs.html', icon: BookOpen },
    { id: 'builder', label: 'Story Builder', href: './demo.html?tab=builder&builder=true', icon: Wrench },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md ${
        compact ? 'px-3 sm:px-4 py-1.5' : 'px-4 sm:px-6 py-3'
      }`}
    >
      <div className={`${compact ? 'w-full' : 'max-w-6xl mx-auto'} flex flex-wrap items-center justify-between gap-3`}>
        <a href="./index.html" className="flex items-center gap-2.5 group focus:outline-none">
          <img
            src={MICROPASTS_LOGO_URL}
            alt="MicroPasts"
            className={`${compact ? 'h-6' : 'h-8'} w-auto object-contain rounded-sm shrink-0`}
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 group-hover:text-teal-800 transition-colors">
              Story Viewer
            </span>
            {!compact && (
              <span className="block text-[11px] font-mono text-slate-500">
                @micropasts/story-viewer
              </span>
            )}
          </div>
        </a>

        <nav aria-label="Primary site navigation" className="flex flex-wrap items-center gap-1 sm:gap-1.5 text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}

          <a
            href="https://github.com/micropasts/story-viewer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-950 font-medium transition-colors ml-1"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
