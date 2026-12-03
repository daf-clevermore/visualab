import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  ChevronRight,
  PencilLine,
  Check,
  X,
  RotateCcw,
  GraduationCap,
} from 'lucide-react';

const cKeywordSet = new Set([
  'int',
  'void',
  'char',
  'float',
  'double',
  'long',
  'short',
  'const',
  'if',
  'else',
  'for',
  'while',
  'do',
  'return',
  'break',
  'continue',
  'switch',
  'case',
  'struct',
  'sizeof',
]);

const cBuiltinSet = new Set(['printf', 'scanf', 'main']);

function renderHighlightedCLine(lineText) {
  const trimmed = lineText.trim();

  if (trimmed.startsWith('#')) {
    const includeMatch = lineText.match(/^(\s*#\w+)(.*)$/);
    if (includeMatch) {
      return (
        <>
          <span className="font-semibold text-fuchsia-300">{includeMatch[1]}</span>
          <span className="text-emerald-300">{includeMatch[2]}</span>
        </>
      );
    }
  }

  const commentIndex = lineText.indexOf('//');
  const codePart = commentIndex >= 0 ? lineText.slice(0, commentIndex) : lineText;
  const commentPart = commentIndex >= 0 ? lineText.slice(commentIndex) : '';

  const tokenRegex = /("[^"]*"|'[^']*'|\b\d+\b|\b[A-Za-z_]\w*\b)/g;
  const elements = [];
  let lastIndex = 0;
  let match = tokenRegex.exec(codePart);

  while (match !== null) {
    if (match.index > lastIndex) {
      elements.push(
        <span key={`plain-${lastIndex}`} className="text-slate-200">
          {codePart.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let tokenClass = 'text-slate-100';

    if (token.startsWith('"') || token.startsWith("'")) {
      tokenClass = 'text-emerald-300';
    } else if (/^\d+$/.test(token)) {
      tokenClass = 'text-amber-300';
    } else if (cKeywordSet.has(token)) {
      tokenClass = 'font-semibold text-sky-300';
    } else if (cBuiltinSet.has(token) || codePart[match.index + token.length] === '(') {
      tokenClass = 'text-indigo-300';
    }

    elements.push(
      <span key={`tok-${match.index}`} className={tokenClass}>
        {token}
      </span>
    );

    lastIndex = match.index + token.length;
    match = tokenRegex.exec(codePart);
  }

  if (lastIndex < codePart.length) {
    elements.push(
      <span key={`tail-${lastIndex}`} className="text-slate-200">
        {codePart.slice(lastIndex)}
      </span>
    );
  }

  if (commentPart) {
    elements.push(
      <span key="comment" className="italic text-slate-400">
        {commentPart}
      </span>
    );
  }

  return elements.length > 0 ? elements : <span>&nbsp;</span>;
}

export default function CodePanel({
  codeLines = [],
  activeLine = null,
  fileName = 'program.c',
  subtitle = 'Bahasa C — Praktikum Smstr 1',
  isTeacherEdited = false,
  teacherSyncNote = '',
  onApplyTeacherCode,
  onResetTeacherCode,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftCode, setDraftCode] = useState(codeLines.join('\n'));

  useEffect(() => {
    if (!isEditing) {
      setDraftCode(codeLines.join('\n'));
    }
  }, [codeLines, isEditing]);

  useEffect(() => {
    setIsEditing(false);
  }, [fileName]);

  const handleOpenEdit = () => {
    setDraftCode(codeLines.join('\n'));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftCode(codeLines.join('\n'));
    setIsEditing(false);
  };

  const handleSaveEdit = () => {
    if (onApplyTeacherCode) {
      onApplyTeacherCode(draftCode);
    }
    setIsEditing(false);
  };

  const draftLineCount = Math.max(draftCode.split('\n').length, 1);

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      {/* Header Papan Kode */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-800 bg-slate-950/90 px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
            <Code2 className="h-3.5 w-3.5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xs font-bold text-white">Papan Kode</h2>
              <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                C
              </span>
            </div>
            <p className="text-[10px] text-slate-400">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-300">
            {fileName}
          </span>
          {!isEditing ? (
            <button
              type="button"
              onClick={handleOpenEdit}
              title="Aktifkan Mode Pengajar untuk mengedit kode"
              className="inline-flex items-center gap-1 rounded-lg bg-amber-400/15 px-2 py-1 text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/30 transition hover:bg-amber-400/25 cursor-pointer"
            >
              <PencilLine className="h-3 w-3" />
              <span>Edit</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-[10px] font-bold text-slate-300 hover:bg-slate-700 cursor-pointer"
            >
              <X className="h-3 w-3" />
              <span>Batal</span>
            </button>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="border-b border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[10px] leading-snug text-amber-200">
          <div className="flex items-center gap-1 font-bold text-amber-300">
            <GraduationCap className="h-3 w-3" />
            <span>Mode Pengajar — Edit kode lalu klik Terapkan</span>
          </div>
        </div>
      )}

      {!isEditing && isTeacherEdited && (
        <div className="flex items-center justify-between gap-2 border-b border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] text-emerald-200">
          <span className="truncate font-semibold">
            Kode Pengajar{teacherSyncNote ? ` (${teacherSyncNote})` : ''}
          </span>
          <button
            type="button"
            onClick={onResetTeacherCode}
            className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {isEditing ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex min-h-0 flex-1 overflow-auto bg-slate-950/60 py-2 font-mono text-[12.5px] leading-5">
            <div
              aria-hidden="true"
              className="select-none border-r border-slate-800 px-2.5 text-right text-[11px] leading-5 text-slate-500 tabular-nums"
            >
              {Array.from({ length: draftLineCount }, (_, idx) => (
                <div key={idx + 1}>{idx + 1}</div>
              ))}
            </div>

            <textarea
              value={draftCode}
              onChange={(event) => setDraftCode(event.target.value)}
              spellCheck={false}
              aria-label="Editor kode Bahasa C untuk Mode Pengajar"
              className="flex-1 resize-none bg-transparent px-2.5 font-mono text-[12.5px] leading-5 text-slate-100 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/90 px-3 py-2">
            {isTeacherEdited ? (
              <button
                type="button"
                onClick={() => {
                  if (onResetTeacherCode) onResetTeacherCode();
                  setIsEditing(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2 py-1 text-[11px] font-bold text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Asli</span>
              </button>
            ) : (
              <span className="text-[10px] text-slate-400">
                {draftLineCount} baris
              </span>
            )}

            <button
              type="button"
              onClick={handleSaveEdit}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Check className="h-3 w-3" />
              <span>Terapkan</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-auto py-2 font-mono text-[12.5px] leading-snug">
            {codeLines.map((lineText, idx) => {
              const lineNumber = idx + 1;
              const isActive = activeLine === lineNumber;

              return (
                <div
                  key={lineNumber}
                  className={`relative flex items-start px-2.5 py-0.5 transition-colors duration-200 ${
                    isActive ? 'bg-amber-400/20' : 'hover:bg-slate-800/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCodeHighlightBar"
                      transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                      className="absolute inset-y-0 left-0 w-1 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]"
                    />
                  )}

                  <div className="mr-2 flex w-7 shrink-0 select-none items-center justify-end gap-0.5 text-[11px]">
                    {isActive ? (
                      <ChevronRight className="h-3 w-3 text-amber-400" />
                    ) : (
                      <span className="w-3" />
                    )}
                    <span
                      className={`tabular-nums ${
                        isActive ? 'font-bold text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      {lineNumber}
                    </span>
                  </div>

                  <pre className="m-0 whitespace-pre-wrap break-words font-mono">
                    {renderHighlightedCLine(lineText)}
                  </pre>
                </div>
              );
            })}
          </div>

          <div className="shrink-0 border-t border-slate-800 bg-slate-950/70 px-3 py-1.5 text-[11px] text-slate-400">
            {activeLine ? (
              <span>
                Menjalankan <strong className="text-amber-300">Baris {activeLine}</strong>
              </span>
            ) : (
              <span>Siap menjalankan program C</span>
            )}
          </div>
        </>
      )}
    </section>
  );
}
