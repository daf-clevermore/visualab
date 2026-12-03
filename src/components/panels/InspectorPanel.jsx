import React from 'react';
import { motion } from 'framer-motion';
import { Box, Activity, Sparkles } from 'lucide-react';

const statLabelMap = {
  comparisons: 'Perbandingan',
  swaps: 'Tukar / Geser',
  iterations: 'Putaran Loop',
  stepsChecked: 'Kotak Dicek',
  shifts: 'Pergeseran',
  stackDepth: 'Tumpukan',
  checks: 'Cek Syarat',
};

function formatVariableValue(val) {
  if (val === null || val === undefined) return 'kosong';
  if (typeof val === 'boolean') return val ? 'true (Benar)' : 'false (Salah)';
  if (typeof val === 'string') return `"${val}"`;
  if (Array.isArray(val)) return `[${val.join(', ')}]`;
  return String(val);
}

export default function InspectorPanel({
  variables = {},
  previousVariables = {},
  stats = {},
  currentStep = 0,
  totalSteps = 0,
}) {
  const variableEntries = Object.entries(variables);
  const statEntries = Object.entries(stats);

  return (
    <aside className="flex h-full min-h-0 flex-col gap-3">
      {/* Panel Memori Variabel */}
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex shrink-0 items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            <Box className="h-3.5 w-3.5" />
          </div>
          <div className="leading-tight">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white">
              Kotak Memori (Variabel)
            </h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Nilai terkini di memori komputer
            </p>
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-1.5 overflow-auto p-3">
          {variableEntries.length === 0 ? (
            <div className="flex h-20 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center text-[11px] text-slate-400 dark:border-slate-800 dark:bg-slate-950/40">
              Belum ada variabel di memori.
            </div>
          ) : (
            variableEntries.map(([varName, varValue]) => {
              const formattedVal = formatVariableValue(varValue);
              const prevVal = previousVariables ? previousVariables[varName] : undefined;
              const hasChanged =
                currentStep > 0 &&
                JSON.stringify(prevVal) !== JSON.stringify(varValue);

              return (
                <motion.div
                  key={`${varName}-${hasChanged ? currentStep : 'steady'}`}
                  initial={hasChanged ? { scale: 1.03 } : false}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors ${
                    hasChanged
                      ? 'border-amber-400 bg-amber-50 dark:border-amber-500/80 dark:bg-amber-950/40'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                      {varName}
                    </span>
                    {hasChanged && (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-amber-200 px-1.5 py-0.5 text-[9px] font-bold text-amber-900 dark:bg-amber-500/30 dark:text-amber-200">
                        <Sparkles className="h-2.5 w-2.5" />
                        Baru
                      </span>
                    )}
                  </div>
                  <div className="max-w-[58%] truncate rounded-md bg-white px-2 py-0.5 font-mono text-xs font-bold text-indigo-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-slate-700">
                    {formattedVal}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </section>

      {/* Panel Statistik Langkah */}
      <section className="shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <div className="leading-tight">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white">
              Penghitung Langkah
            </h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Catatan kerja komputer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-800/60">
            <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Progres Langkah
            </p>
            <p className="mt-0.5 text-base font-extrabold text-slate-900 tabular-nums dark:text-white">
              {totalSteps > 0 ? currentStep + 1 : 0}{' '}
              <span className="text-[11px] font-semibold text-slate-400">
                / {totalSteps}
              </span>
            </p>
          </div>

          {statEntries.map(([statKey, statVal]) => (
            <div
              key={statKey}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-800/60"
            >
              <p className="truncate text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {statLabelMap[statKey] || statKey}
              </p>
              <p className="mt-0.5 text-base font-extrabold text-indigo-700 tabular-nums dark:text-indigo-300">
                {statVal}
              </p>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
