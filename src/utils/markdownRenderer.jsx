import React, { useState } from 'react';

function GlossaryTerm({ term, definition }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        className="font-medium text-teal-800 underline decoration-dotted decoration-teal-600 underline-offset-2 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
      >
        {term}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute left-0 bottom-full mb-1.5 z-50 w-60 p-2.5 rounded-md border border-slate-300 bg-white text-slate-800 text-xs leading-snug shadow-lg block"
        >
          <strong className="block text-teal-900 font-semibold mb-0.5">{term}</strong>
          {definition}
        </span>
      )}
    </span>
  );
}

function renderInline(text) {
  // Matches [[term|definition]], ![alt](url), [label](url), **bold**, *italic*, `code`
  const tokenRegex =
    /(\[\[[^|\]]+\|[^\]]+\]\]|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = String(text).split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('[[') && part.endsWith(']]')) {
      const m = part.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
      if (m) {
        return <GlossaryTerm key={idx} term={m[1].trim()} definition={m[2].trim()} />;
      }
    }

    if (part.startsWith('![')) {
      const m = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (m) {
        return (
          <figure key={idx} className="my-3">
            <img
              src={m[2]}
              alt={m[1] || 'Story illustration'}
              loading="lazy"
              className="w-full max-h-64 object-cover rounded-md border border-slate-200 dark:border-slate-700 shadow-sm"
            />
            {m[1] && (
              <figcaption className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 italic">
                {m[1]}
              </figcaption>
            )}
          </figure>
        );
      }
    }

    if (part.startsWith('[')) {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        return (
          <a
            key={idx}
            href={m[2]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-amber-700 dark:text-amber-400 underline decoration-amber-500/50 hover:text-amber-600"
          >
            {m[1]}
          </a>
        );
      }
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[11px] font-mono text-amber-800 dark:text-amber-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
}

/**
 * Lightweight, safe Markdown-to-React renderer supporting headings, blockquotes,
 * bullet lists, inline images (![alt](url)), links, bold, italic, and code.
 */
export function renderMarkdown(source) {
  if (!source) return null;
  const lines = String(source).split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-5 space-y-1 my-2">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      return;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(idx);

    if (line.startsWith('### ')) {
      blocks.push(
        <h4 key={idx} className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1">
          {renderInline(line.slice(4))}
        </h4>
      );
    } else if (line.startsWith('## ')) {
      blocks.push(
        <h3 key={idx} className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1">
          {renderInline(line.slice(3))}
        </h3>
      );
    } else if (line.startsWith('# ')) {
      blocks.push(
        <h2 key={idx} className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1">
          {renderInline(line.slice(2))}
        </h2>
      );
    } else if (line.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={idx}
          className="my-2 pl-3 border-l-2 border-amber-500/70 italic text-slate-600 dark:text-slate-300"
        >
          {renderInline(line.slice(2))}
        </blockquote>
      );
    } else {
      blocks.push(
        <p key={idx} className="my-1.5">
          {renderInline(line)}
        </p>
      );
    }
  });

  flushList('end');
  return blocks;
}
