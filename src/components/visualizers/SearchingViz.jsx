import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Target, CheckCircle2, XCircle } from 'lucide-react';
import { statusColorStyles } from '../../utils/colorLegend';

export default function SearchingViz({ visualState }) {
  const cards = visualState?.cards || [];
  const pointers = visualState?.pointers || {};
  const algorithm = visualState?.algorithm || 'binary';
  const target = visualState?.target;
  const foundIndex = visualState?.foundIndex;
  const done = visualState?.done;

  const isDense = cards.length > 8;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-2 py-2">
      {/* Banner Target Pencarian */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3.5 py-1 shadow-xs dark:border-indigo-800 dark:bg-slate-900">
          <Target className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Dicari:
          </span>
          <span className="font-mono text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
            {target}
          </span>
        </div>

        {done && foundIndex !== null && foundIndex >= 0 && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-200 dark:ring-emerald-700"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Ketemu di Index {foundIndex}!</span>
          </motion.div>
        )}

        {done && foundIndex === -1 && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-800 ring-1 ring-rose-300 dark:bg-rose-950/80 dark:text-rose-200 dark:ring-rose-700"
          >
            <XCircle className="h-3.5 w-3.5" />
            <span>Tidak Ditemukan (-1)</span>
          </motion.div>
        )}
      </div>

      {/* Deretan Kartu — Fleksibel untuk 4 s/d 12 kartu tanpa scroll */}
      <div
        className={`flex w-full max-w-[660px] flex-wrap items-start justify-center ${
          isDense ? 'gap-1.5' : 'gap-2.5'
        }`}
      >
        {cards.map((card, idx) => {
          const style = statusColorStyles[card.status] || statusColorStyles.default;
          const isDimmed = card.status === 'dimmed';
          const isComparing = card.status === 'comparing';
          const isFound = card.status === 'found';

          const isLow = algorithm === 'binary' && pointers.low === idx;
          const isMid = algorithm === 'binary' && pointers.mid === idx;
          const isHigh = algorithm === 'binary' && pointers.high === idx;
          const isLinearCurrent = algorithm === 'linear' && pointers.current === idx;

          return (
            <div
              key={card.id}
              className={`flex flex-col items-center ${
                isDense ? 'w-[46px] sm:w-[50px]' : 'w-[58px] sm:w-[66px]'
              }`}
            >
              <span className="mb-1 font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                [{idx}]
              </span>

              <motion.div
                layout
                animate={{
                  y: isComparing || isFound ? -8 : 0,
                  scale: isFound ? 1.07 : isComparing ? 1.04 : isDimmed ? 0.94 : 1,
                  opacity: isDimmed ? 0.4 : 1,
                }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className={`relative flex w-full flex-col items-center justify-center rounded-xl border-2 shadow-sm transition-colors duration-200 ${
                  isDense ? 'h-14' : 'h-16'
                } ${style.bg} ${style.border} ${style.text}`}
              >
                <span
                  className={`font-mono font-extrabold ${
                    isDense ? 'text-sm' : 'text-lg'
                  } ${
                    isDimmed ? 'line-through decoration-2 decoration-slate-400' : ''
                  }`}
                >
                  {card.value}
                </span>
                {isDimmed && !isDense && (
                  <span className="text-[8px] font-bold uppercase opacity-70">
                    Dicoret
                  </span>
                )}
              </motion.div>

              {/* Area Panah Penunjuk */}
              <div className="mt-1.5 flex min-h-[48px] flex-col items-center gap-0.5">
                {isLinearCurrent && (
                  <motion.div
                    layoutId="linearPointer"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="flex flex-col items-center"
                  >
                    <ArrowUp className="h-3 w-3 text-amber-500" />
                    <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow-xs">
                      i
                    </span>
                  </motion.div>
                )}

                {isLow && (
                  <motion.div
                    layoutId="binaryLowPointer"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="flex items-center gap-0.5 rounded bg-sky-600 px-1 py-0.5 text-[8px] font-extrabold text-white shadow-xs"
                  >
                    <ArrowUp className="h-2.5 w-2.5" />
                    <span>{isDense ? 'L' : 'KIRI'}</span>
                  </motion.div>
                )}

                {isMid && (
                  <motion.div
                    layoutId="binaryMidPointer"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="flex items-center gap-0.5 rounded bg-amber-500 px-1 py-0.5 text-[8px] font-extrabold text-white shadow-xs"
                  >
                    <ArrowUp className="h-2.5 w-2.5" />
                    <span>{isDense ? 'M' : 'MID'}</span>
                  </motion.div>
                )}

                {isHigh && (
                  <motion.div
                    layoutId="binaryHighPointer"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="flex items-center gap-0.5 rounded bg-indigo-600 px-1 py-0.5 text-[8px] font-extrabold text-white shadow-xs"
                  >
                    <ArrowUp className="h-2.5 w-2.5" />
                    <span>{isDense ? 'H' : 'KANAN'}</span>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {algorithm === 'binary' && (
        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-sky-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
              {isDense ? 'L' : 'KIRI'}
            </span>
            = Low
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
              {isDense ? 'M' : 'MID'}
            </span>
            = Tengah
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
              {isDense ? 'H' : 'KANAN'}
            </span>
            = High
          </span>
        </div>
      )}
    </div>
  );
}
