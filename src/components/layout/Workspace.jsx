import React from 'react';
import CodePanel from '../panels/CodePanel';
import InspectorPanel from '../panels/InspectorPanel';
import ExplanationBanner from '../panels/ExplanationBanner';
import { universalLegendItems } from '../../utils/colorLegend';

export default function Workspace({
  codeLines,
  fileName,
  isTeacherEdited,
  teacherSyncNote,
  onApplyTeacherCode,
  onResetTeacherCode,
  analogyTitle,
  analogySubtitle,
  controls,
  legendItems = universalLegendItems,
  currentFrame,
  previousFrame,
  currentStep,
  totalSteps,
  children,
}) {
  return (
    <main className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-3 py-2.5 lg:min-h-0 lg:overflow-hidden lg:px-5">
      <div className="grid flex-1 grid-cols-1 gap-3 lg:min-h-0 lg:grid-cols-12">
        {/* Panel Kiri — Papan Kode */}
        <div className="lg:col-span-4 lg:min-h-0 xl:col-span-3">
          <CodePanel
            codeLines={codeLines}
            activeLine={currentFrame?.activeLine ?? null}
            fileName={fileName}
            isTeacherEdited={isTeacherEdited}
            teacherSyncNote={teacherSyncNote}
            onApplyTeacherCode={onApplyTeacherCode}
            onResetTeacherCode={onResetTeacherCode}
          />
        </div>

        {/* Panel Tengah — Panggung Visual */}
        <section className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5 lg:min-h-0 xl:col-span-6">
          {/* Header Kanvas & Kontrol Input */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold text-slate-900 dark:text-white">
                {analogyTitle}
              </h2>
              <p className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {analogySubtitle}
              </p>
            </div>
            {controls && (
              <div className="flex flex-wrap items-center gap-1.5">
                {controls}
              </div>
            )}
          </div>

          {/* Legenda Warna Universal */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200/70 dark:bg-slate-800/70 dark:text-slate-300 dark:ring-slate-700/70">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Warna:
            </span>
            {legendItems.map((item) => (
              <span key={item.key} className="inline-flex items-center gap-1">
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          {/* Area Animasi Utama */}
          <div className="relative flex min-h-[250px] flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] bg-slate-50/40 p-2.5 dark:border-slate-800 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] dark:bg-slate-950/60 lg:min-h-0">
            {children}
          </div>

          {/* Kotak Narasi Mentor */}
          <ExplanationBanner
            explanation={currentFrame?.explanation}
            stepIndex={currentStep}
            totalSteps={totalSteps}
          />
        </section>

        {/* Panel Kanan — Kotak Memori & Statistik */}
        <div className="lg:col-span-3 lg:min-h-0 xl:col-span-3">
          <InspectorPanel
            variables={currentFrame?.variables}
            previousVariables={previousFrame?.variables}
            stats={currentFrame?.stats}
            currentStep={currentStep}
            totalSteps={totalSteps}
          />
        </div>
      </div>
    </main>
  );
}
