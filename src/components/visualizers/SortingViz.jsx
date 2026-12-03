import React from 'react';
import { motion } from 'framer-motion';
import { statusColorStyles } from '../../utils/colorLegend';

export default function SortingViz({ visualState }) {
  const items = visualState?.items || [];
  const pointers = visualState?.pointers || {};
  const algorithm = visualState?.algorithm || 'bubble';
  const sortOrder = visualState?.sortOrder || 'asc';

  const maxValue = Math.max(...items.map((item) => item.value), 100);
  const isDense = items.length > 8;

  return (
    <div className="flex h-full w-full flex-col items-center justify-end px-2 py-2">
      <div
        className={`flex h-[225px] w-full max-w-[640px] items-end justify-center ${
          isDense ? 'gap-1.5' : 'gap-2.5 sm:gap-3.5'
        }`}
      >
        {items.map((item, idx) => {
          const style = statusColorStyles[item.status] || statusColorStyles.default;
          const isElevated = item.status === 'comparing' || item.status === 'swapping';
          const heightPercent = Math.max(18, Math.round((item.value / maxValue) * 100));

          const activeLabels = [];
          if (algorithm === 'bubble') {
            if (pointers.j === idx) activeLabels.push('j');
            if (pointers.nextJ === idx) activeLabels.push('j+1');
          } else if (algorithm === 'insertion') {
            if (pointers.keyIdx === idx) activeLabels.push('key');
            if (pointers.j === idx) activeLabels.push('j');
            if (pointers.i === idx && pointers.keyIdx !== idx) activeLabels.push('i');
          } else {
            if (pointers.i === idx) activeLabels.push('i');
            if (pointers.extremeIndex === idx) {
              activeLabels.push(sortOrder === 'desc' ? 'max' : 'min');
            }
            if (pointers.j === idx) activeLabels.push('j');
          }

          return (
            <motion.div
              key={item.id}
              layout
              transition={{
                layout: { type: 'spring', stiffness: 320, damping: 28 },
              }}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              {/* Nilai di atas balok */}
              <motion.span
                animate={{
                  y: isElevated ? -10 : 0,
                  scale: isElevated ? 1.08 : 1,
                }}
                transition={{ duration: 0.2 }}
                className={`mb-1.5 rounded-md font-mono font-extrabold shadow-xs ${
                  isDense ? 'px-1 py-0.5 text-[11px]' : 'px-1.5 py-0.5 text-xs'
                } ${style.badgeBg} ${style.badgeText}`}
              >
                {item.value}
              </motion.span>

              {/* Balok grafis */}
              <motion.div
                animate={{
                  y: isElevated ? -10 : 0,
                }}
                transition={{ duration: 0.2 }}
                style={{ height: `${heightPercent}%` }}
                className={`relative flex w-full max-w-[60px] items-end justify-center rounded-t-xl border-2 shadow-sm transition-colors duration-200 ${style.solidBg} ${style.border}`}
              >
                {item.status === 'swapping' && !isDense && (
                  <span className="mb-1.5 rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-extrabold text-rose-700 shadow-xs">
                    {algorithm === 'insertion' ? 'Geser' : 'Tukar'}
                  </span>
                )}
              </motion.div>

              {/* Index & Pointer */}
              <div className="mt-1.5 flex min-h-[36px] flex-col items-center">
                <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  [{idx}]
                </span>
                <div className="mt-0.5 flex flex-wrap justify-center gap-0.5">
                  {activeLabels.map((lbl) => (
                    <span
                      key={lbl}
                      className={`rounded px-1 py-0.5 font-mono text-[9px] font-bold text-white shadow-xs ${
                        lbl === 'min' || lbl === 'max' || lbl === 'key'
                          ? 'bg-rose-600'
                          : lbl === 'i'
                          ? 'bg-emerald-600'
                          : 'bg-indigo-600'
                      }`}
                    >
                      {lbl}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
