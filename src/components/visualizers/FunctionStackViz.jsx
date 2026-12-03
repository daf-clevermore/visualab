import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowDown, PauseCircle, CheckCircle2, Terminal } from 'lucide-react';

export default function FunctionStackViz({ visualState }) {
  const stack = visualState?.stack || [];
  const returningValue = visualState?.returningValue;
  const outputMessage = visualState?.outputMessage;

  const reversedStack = [...stack].reverse();

  return (
    <div className="flex h-full w-full flex-col items-center justify-between gap-2.5 px-2 py-1">
      <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-600 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
        <span>Tumpukan Call Stack — Paling Atas = Sedang Jalan</span>
      </div>

      {/* Wadah Call Stack */}
      <div className="relative flex w-full max-w-[440px] flex-1 flex-col justify-end rounded-b-2xl border-x-4 border-b-4 border-slate-300 bg-white/70 px-3 pb-3 pt-4 shadow-inner dark:border-slate-700 dark:bg-slate-900/60">
        <div className="flex flex-col gap-2.5">
          <AnimatePresence mode="popLayout">
            {reversedStack.map((frameCard) => {
              const isWaiting = frameCard.status === 'waiting';
              const isReturning = frameCard.status === 'returning';
              const isDone = frameCard.status === 'done';
              const isReceiving = frameCard.status === 'receiving';

              let cardColorClass =
                'border-amber-400 bg-amber-50/95 shadow-sm ring-2 ring-amber-200/70 dark:border-amber-500/80 dark:bg-amber-950/40 dark:ring-amber-900/50';
              if (isWaiting) {
                cardColorClass =
                  'border-slate-300 bg-slate-100/90 opacity-65 dark:border-slate-700 dark:bg-slate-800/70';
              } else if (isReturning || isDone || isReceiving) {
                cardColorClass =
                  'border-emerald-500 bg-emerald-50 shadow-sm ring-2 ring-emerald-200 dark:border-emerald-500/80 dark:bg-emerald-950/45 dark:ring-emerald-900/50';
              }

              const localEntries = Object.entries(frameCard.locals || {});

              return (
                <motion.div
                  key={frameCard.id}
                  layout
                  initial={{ opacity: 0, y: -44, scale: 0.92 }}
                  animate={{
                    opacity: isWaiting ? 0.65 : 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{ opacity: 0, y: -48, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                  className={`relative rounded-xl border-2 p-3 transition-colors duration-200 ${cardColorClass}`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="leading-tight">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {frameCard.role}
                      </span>
                      <h3 className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                        Fungsi: {frameCard.name}
                      </h3>
                    </div>

                    {isWaiting ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        <PauseCircle className="h-3 w-3" />
                        Menunggu
                      </span>
                    ) : isDone ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-900 dark:bg-emerald-900 dark:text-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        Selesai
                      </span>
                    ) : isReturning ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        Kirim Hasil
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-amber-950">
                        Sedang Jalan
                      </span>
                    )}
                  </div>

                  <div className="rounded-lg bg-white/90 p-2 ring-1 ring-slate-200/80 dark:bg-slate-900/90 dark:ring-slate-700">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Variabel Lokal
                    </p>
                    {localEntries.length === 0 ? (
                      <p className="text-[11px] italic text-slate-400">
                        Belum ada variabel lokal
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {localEntries.map(([key, val]) => (
                          <div
                            key={key}
                            className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800"
                          >
                            <span className="font-semibold text-slate-600 dark:text-slate-300">
                              {key} =
                            </span>
                            <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                              {String(val)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {isReturning && returningValue !== null && (
                    <motion.div
                      initial={{ y: -6, opacity: 0, scale: 0.85 }}
                      animate={{ y: 20, opacity: 1, scale: 1.05 }}
                      transition={{
                        type: 'spring',
                        stiffness: 220,
                        damping: 18,
                      }}
                      className="absolute -bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-emerald-600 px-3 py-0.5 font-mono text-[11px] font-extrabold text-white shadow-lg ring-4 ring-white dark:ring-slate-900"
                    >
                      <ArrowDown className="h-3 w-3" />
                      <span>return {returningValue}</span>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Output Console */}
      <div className="min-h-[32px] w-full max-w-[440px]">
        <AnimatePresence>
          {outputMessage && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-emerald-300 shadow-sm ring-1 ring-slate-700"
            >
              <Terminal className="h-3.5 w-3.5 text-emerald-400" />
              <span>Output: {outputMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
