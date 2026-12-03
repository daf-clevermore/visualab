import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';

export default function ExplanationBanner({
  explanation = '',
  stepIndex = 0,
  totalSteps = 0,
}) {
  return (
    <div className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50/85 px-3 py-2.5 shadow-xs dark:border-indigo-900/70 dark:bg-indigo-950/50">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
          <MessageSquareText className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-0.5 flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              Penjelasan Langkah
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700 ring-1 ring-indigo-200 tabular-nums dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800">
              Langkah {totalSteps > 0 ? stepIndex + 1 : 0} / {totalSteps}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
              className="text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100"
            >
              {explanation || 'Tekan tombol Maju atau Play untuk mulai melihat alur kerja program.'}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
