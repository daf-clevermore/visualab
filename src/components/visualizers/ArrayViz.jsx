import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { statusColorStyles } from '../../utils/colorLegend';
import { ArrowDown } from 'lucide-react';

export default function ArrayViz({ visualState }) {
  const items = visualState?.items || [];
  const highlightIndex = visualState?.highlightIndex;
  const actionLabel = visualState?.actionLabel || '';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-2 py-2">
      {actionLabel && (
        <div className="rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-bold text-indigo-700 shadow-xs dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300">
          {actionLabel}
        </div>
      )}

      {/* Deretan Loker Memori */}
      <div className="flex flex-wrap items-end justify-center gap-2.5 sm:gap-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, idx) => {
            const isHighlighted = highlightIndex === idx;
            const style = item.isEmpty
              ? statusColorStyles.dimmed
              : statusColorStyles[item.status] || statusColorStyles.default;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -24, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  layout: { type: 'spring', stiffness: 320, damping: 28 },
                  duration: 0.26,
                }}
                className="flex flex-col items-center"
              >
                <div className="mb-1 flex h-5 items-center justify-center">
                  {isHighlighted && (
                    <motion.div
                      initial={{ y: -4, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex items-center gap-0.5 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs"
                    >
                      <ArrowDown className="h-2.5 w-2.5" />
                      <span>Aktif</span>
                    </motion.div>
                  )}
                </div>

                <div className="mb-1 rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300 shadow-xs dark:bg-slate-950 dark:ring-1 dark:ring-slate-700">
                  Index: {idx}
                </div>

                <div
                  className={`relative flex h-20 w-18 flex-col items-center justify-center rounded-xl border-2 transition-colors duration-200 sm:h-24 sm:w-20 ${
                    item.isEmpty
                      ? 'border-dashed border-slate-300 bg-slate-100/80 text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'
                      : `${style.bg} ${style.border} ${style.text} shadow-sm`
                  }`}
                >
                  <span className="absolute right-1.5 top-1/2 h-3.5 w-1 -translate-y-1/2 rounded-full bg-current opacity-25" />

                  {item.isEmpty ? (
                    <span className="text-[10px] font-bold uppercase tracking-wide">
                      Kosong
                    </span>
                  ) : (
                    <>
                      <span className="font-mono text-xl font-extrabold sm:text-2xl">
                        {item.value}
                      </span>
                      <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider opacity-70">
                        arr[{idx}]
                      </span>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <p className="max-w-md text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Setiap kotak adalah satu <strong>loker memori</strong>. Nomor index selalu
        mulai dari{' '}
        <code className="rounded bg-slate-200 px-1 font-mono font-bold text-slate-800 dark:bg-slate-800 dark:text-amber-300">
          0
        </code>
        .
      </p>
    </div>
  );
}
