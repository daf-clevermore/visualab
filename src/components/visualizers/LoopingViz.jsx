import React from 'react';
import { motion } from 'framer-motion';
import { Flag, CheckCircle2, XCircle, Coins } from 'lucide-react';

export default function LoopingViz({ visualState }) {
  const loopType = visualState?.loopType || 'for';
  const n = visualState?.n ?? 3;
  const activeStation = visualState?.activeStation || 'start';
  const conditionResult = visualState?.conditionResult;
  const i = visualState?.i ?? 1;
  const total = visualState?.total ?? 0;
  const finished = visualState?.finished ?? false;

  const isDoWhile = loopType === 'do-while';

  const stationPositions = isDoWhile
    ? {
        start: { x: 110, y: 98 },
        action: { x: 400, y: 98 },
        increment: { x: 400, y: 186 },
        condition: { x: 110, y: 186 },
        finish: { x: 158, y: 320 },
      }
    : {
        start: { x: 110, y: 98 },
        condition: { x: 400, y: 98 },
        action: { x: 400, y: 186 },
        increment: { x: 110, y: 186 },
        finish: { x: 158, y: 320 },
      };

  const runnerPos = stationPositions[activeStation] || stationPositions.start;

  const getStationClasses = (stationKey) => {
    const isCurrent = activeStation === stationKey;
    if (stationKey === 'condition') {
      if (isCurrent && conditionResult === true) {
        return 'border-emerald-500 bg-emerald-100 text-emerald-950 ring-4 ring-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-100 dark:ring-emerald-900';
      }
      if (isCurrent && conditionResult === false) {
        return 'border-rose-500 bg-rose-100 text-rose-950 ring-4 ring-rose-200 dark:bg-rose-950/80 dark:text-rose-100 dark:ring-rose-900';
      }
      if (isCurrent) {
        return 'border-amber-500 bg-amber-100 text-amber-950 ring-4 ring-amber-200 dark:bg-amber-950/80 dark:text-amber-100 dark:ring-amber-900';
      }
      return 'border-sky-300 bg-white text-slate-800 dark:border-sky-700 dark:bg-slate-900 dark:text-slate-100';
    }

    if (isCurrent) {
      return 'border-amber-500 bg-amber-100 text-amber-950 ring-4 ring-amber-200 shadow-md dark:bg-amber-950/80 dark:text-amber-100 dark:ring-amber-900';
    }
    return 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
  };

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <div className="relative h-[340px] w-[510px] shrink-0 origin-center scale-[0.82] select-none sm:scale-[0.88] xl:scale-95">
        <svg
          viewBox="0 0 510 340"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <rect
            x="110"
            y="64"
            width="290"
            height="180"
            rx="44"
            fill="none"
            stroke="#64748b"
            strokeWidth="10"
            opacity="0.3"
          />
          <rect
            x="110"
            y="64"
            width="290"
            height="180"
            rx="44"
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.5"
            strokeDasharray="8 8"
          />

          <polygon points="262,56 274,64 262,72" fill="#6366f1" />
          <polygon points="408,148 400,160 392,148" fill="#6366f1" />
          <polygon points="248,236 236,244 248,252" fill="#6366f1" />
          <polygon points="102,160 110,148 118,160" fill="#6366f1" />
        </svg>

        {/* Celengan di Tengah Lintasan */}
        <div className="absolute left-1/2 top-[154px] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border-2 border-indigo-200 bg-white/95 px-5 py-2.5 shadow-sm dark:border-indigo-800 dark:bg-slate-900/95">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
            <Coins className="h-3.5 w-3.5" />
            <span>Isi Celengan</span>
          </div>
          <span className="mt-0.5 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
            total = {total}
          </span>
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            Mode: <strong className="text-indigo-700 dark:text-indigo-300">{loopType}</strong> (N = {n})
          </span>
        </div>

        {/* Pos 1: Start */}
        <motion.div
          layout
          className={`absolute left-[22px] top-[24px] flex w-[176px] flex-col items-center rounded-2xl border-2 px-3 py-2 text-center shadow-xs transition-colors ${getStationClasses(
            'start'
          )}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
            1. Start / Persiapan
          </span>
          <span className="font-mono text-xs font-extrabold">
            i = 1, total = 0
          </span>
        </motion.div>

        {/* Pos Gerbang Syarat */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          style={{
            left: isDoWhile ? 22 : 312,
            top: isDoWhile ? 204 : 24,
          }}
          className={`absolute flex w-[176px] flex-col items-center rounded-2xl border-2 px-3 py-2 text-center shadow-xs transition-colors ${getStationClasses(
            'condition'
          )}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
            {isDoWhile ? '4. Gerbang Akhir' : '2. Gerbang Tiket'}
          </span>
          <span className="font-mono text-xs font-extrabold">
            Syarat: {i} &lt;= {n} ?
          </span>
          {activeStation === 'condition' && conditionResult !== null && (
            <span
              className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white ${
                conditionResult ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
            >
              {conditionResult ? (
                <>
                  <CheckCircle2 className="h-3 w-3" />
                  BENAR
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3" />
                  SALAH
                </>
              )}
            </span>
          )}
        </motion.div>

        {/* Pos Aksi */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          style={{
            left: 312,
            top: isDoWhile ? 24 : 204,
          }}
          className={`absolute flex w-[176px] flex-col items-center rounded-2xl border-2 px-3 py-2 text-center shadow-xs transition-colors ${getStationClasses(
            'action'
          )}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
            {isDoWhile ? '2. Aksi (Jalan Dulu)' : '3. Aksi di Dalam Loop'}
          </span>
          <span className="font-mono text-xs font-extrabold">
            total = total + i
          </span>
        </motion.div>

        {/* Pos i++ */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          style={{
            left: isDoWhile ? 312 : 22,
            top: 204,
          }}
          className={`absolute flex w-[176px] flex-col items-center rounded-2xl border-2 px-3 py-2 text-center shadow-xs transition-colors ${getStationClasses(
            'increment'
          )}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
            {isDoWhile ? '3. Langkah Berikut' : '4. Langkah Berikut'}
          </span>
          <span className="font-mono text-xs font-extrabold">
            i++ (Naikkan i)
          </span>
        </motion.div>

        {/* Garis Finish */}
        <div
          className={`absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border-2 px-4 py-1 text-xs font-extrabold transition-all ${
            finished
              ? 'scale-105 border-emerald-500 bg-emerald-100 text-emerald-900 shadow-sm dark:bg-emerald-950/90 dark:text-emerald-200'
              : 'border-slate-200 bg-white/80 text-slate-400 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-500'
          }`}
        >
          <Flag className="h-3.5 w-3.5" />
          <span>Finish (Keluar Loop)</span>
        </div>

        {/* Token Pelari */}
        <motion.div
          animate={{
            x: runnerPos.x - 19,
            y: runnerPos.y - 19,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="pointer-events-none absolute left-0 top-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-600 font-mono text-[11px] font-extrabold text-white shadow-[0_0_16px_rgba(79,70,229,0.75)]"
        >
          i={i}
        </motion.div>
      </div>
    </div>
  );
}
