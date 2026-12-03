import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ShieldQuestion } from 'lucide-react';
import { statusColorStyles } from '../../utils/colorLegend';

const orbCoordinates = {
  start: { x: 170, y: 34 },
  gate1: { x: 152, y: 123 },
  outputA: { x: 105, y: 168 },
  gate2: { x: 492, y: 215 },
  outputB: { x: 270, y: 266 },
  outputC: { x: 465, y: 266 },
};

function GateStatusPill({ status }) {
  if (status === 'true') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
        <CheckCircle2 className="h-3 w-3" />
        TERBUKA (Benar)
      </span>
    );
  }
  if (status === 'false') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
        <XCircle className="h-3 w-3" />
        TERTUTUP (Salah)
      </span>
    );
  }
  if (status === 'checking') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
        <ShieldQuestion className="h-3 w-3" />
        MEMERIKSA...
      </span>
    );
  }
  return (
    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
      Menunggu
    </span>
  );
}

export default function ConditionalViz({ visualState }) {
  const nilai = visualState?.nilai ?? 75;
  const orbPosition = visualState?.orbPosition || 'start';
  const gate1Status = visualState?.gate1Status || 'default';
  const gate2Status = visualState?.gate2Status || 'default';
  const resultBranch = visualState?.resultBranch || null;
  const takenPaths = visualState?.takenPaths || [];

  const gate1Style = statusColorStyles[gate1Status] || statusColorStyles.default;
  const gate2Style = statusColorStyles[gate2Status] || statusColorStyles.default;
  const orbPos = orbCoordinates[orbPosition] || orbCoordinates.start;

  const isPathTaken = (pathName) => takenPaths.includes(pathName);

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden">
      <div className="relative h-[350px] w-[540px] shrink-0 origin-center scale-[0.82] select-none sm:scale-[0.88] xl:scale-95">
        {/* Jalur Pipa SVG */}
        <svg
          viewBox="0 0 540 350"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 260 52 L 260 96"
            fill="none"
            stroke={isPathTaken('start-gate1') ? '#6366f1' : '#64748b'}
            strokeWidth={isPathTaken('start-gate1') ? 4 : 2.5}
            strokeLinecap="round"
            opacity={isPathTaken('start-gate1') ? 1 : 0.45}
          />

          <path
            d="M 192 122 L 105 122 L 105 186"
            fill="none"
            stroke={isPathTaken('gate1-outputA') ? '#10b981' : '#64748b'}
            strokeWidth={isPathTaken('gate1-outputA') ? 4 : 2.5}
            strokeDasharray={isPathTaken('gate1-outputA') ? 'none' : '6 5'}
            opacity={isPathTaken('gate1-outputA') ? 1 : 0.45}
          />
          <text
            x="118"
            y="114"
            className="fill-emerald-600 text-[11px] font-bold dark:fill-emerald-400"
          >
            YA (Benar)
          </text>

          <path
            d="M 328 122 L 390 122 L 390 186"
            fill="none"
            stroke={isPathTaken('gate1-gate2') ? '#f43f5e' : '#64748b'}
            strokeWidth={isPathTaken('gate1-gate2') ? 4 : 2.5}
            strokeDasharray={isPathTaken('gate1-gate2') ? 'none' : '6 5'}
            opacity={isPathTaken('gate1-gate2') ? 1 : 0.45}
          />
          <text
            x="336"
            y="114"
            className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400"
          >
            TIDAK
          </text>

          <path
            d="M 324 215 L 270 215 L 270 284"
            fill="none"
            stroke={isPathTaken('gate2-outputB') ? '#10b981' : '#64748b'}
            strokeWidth={isPathTaken('gate2-outputB') ? 4 : 2.5}
            strokeDasharray={isPathTaken('gate2-outputB') ? 'none' : '6 5'}
            opacity={isPathTaken('gate2-outputB') ? 1 : 0.45}
          />
          <text
            x="274"
            y="207"
            className="fill-emerald-600 text-[11px] font-bold dark:fill-emerald-400"
          >
            YA
          </text>

          <path
            d="M 456 215 L 465 215 L 465 284"
            fill="none"
            stroke={isPathTaken('gate2-outputC') ? '#f43f5e' : '#64748b'}
            strokeWidth={isPathTaken('gate2-outputC') ? 4 : 2.5}
            strokeDasharray={isPathTaken('gate2-outputC') ? 'none' : '6 5'}
            opacity={isPathTaken('gate2-outputC') ? 1 : 0.45}
          />
          <text
            x="458"
            y="207"
            className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400"
          >
            ELSE
          </text>
        </svg>

        {/* Pos Start */}
        <div className="absolute left-[195px] top-[14px] flex h-[40px] w-[130px] items-center justify-center rounded-full border-2 border-indigo-300 bg-white text-xs font-extrabold text-indigo-800 shadow-xs dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200">
          Masuk: nilai = {nilai}
        </div>

        {/* Gerbang 1 */}
        <div
          className={`absolute left-[178px] top-[92px] flex h-[62px] w-[164px] flex-col items-center justify-center rounded-2xl border-2 px-2 shadow-sm transition-colors duration-200 ${gate1Style.bg} ${gate1Style.border}`}
        >
          <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-slate-100">
            if ({nilai} &gt;= 80) ?
          </span>
          <div className="mt-1">
            <GateStatusPill status={gate1Status} />
          </div>
        </div>

        {/* Output Predikat A */}
        <div
          className={`absolute left-[34px] top-[186px] flex h-[58px] w-[142px] flex-col items-center justify-center rounded-2xl border-2 px-2 text-center transition-all duration-200 ${
            resultBranch === 'A'
              ? 'scale-105 border-emerald-500 bg-emerald-100 text-emerald-950 shadow-md ring-4 ring-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-100 dark:ring-emerald-900'
              : 'border-slate-200 bg-white/85 text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Output Jalur 1
          </span>
          <span className="text-sm font-extrabold">Predikat A</span>
        </div>

        {/* Gerbang 2 */}
        <div
          className={`absolute left-[310px] top-[184px] flex h-[62px] w-[160px] flex-col items-center justify-center rounded-2xl border-2 px-2 shadow-sm transition-colors duration-200 ${gate2Style.bg} ${gate2Style.border} ${
            gate2Status === 'dimmed' ? 'opacity-45' : 'opacity-100'
          }`}
        >
          <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-slate-100">
            else if ({nilai} &gt;= 60)
          </span>
          <div className="mt-1">
            <GateStatusPill status={gate2Status} />
          </div>
        </div>

        {/* Output Predikat B */}
        <div
          className={`absolute left-[200px] top-[284px] flex h-[58px] w-[140px] flex-col items-center justify-center rounded-2xl border-2 px-2 text-center transition-all duration-200 ${
            resultBranch === 'B'
              ? 'scale-105 border-emerald-500 bg-emerald-100 text-emerald-950 shadow-md ring-4 ring-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-100 dark:ring-emerald-900'
              : 'border-slate-200 bg-white/85 text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Output Jalur 2
          </span>
          <span className="text-sm font-extrabold">Predikat B</span>
        </div>

        {/* Output Predikat C */}
        <div
          className={`absolute left-[395px] top-[284px] flex h-[58px] w-[138px] flex-col items-center justify-center rounded-2xl border-2 px-2 text-center transition-all duration-200 ${
            resultBranch === 'C'
              ? 'scale-105 border-emerald-500 bg-emerald-100 text-emerald-950 shadow-md ring-4 ring-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-100 dark:ring-emerald-900'
              : 'border-slate-200 bg-white/85 text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Output Else
          </span>
          <span className="text-sm font-extrabold">Predikat C</span>
        </div>

        {/* Bola Energi */}
        <motion.div
          animate={{
            x: orbPos.x - 20,
            y: orbPos.y - 20,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="pointer-events-none absolute left-0 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-600 font-mono text-xs font-extrabold text-white shadow-[0_0_16px_rgba(79,70,229,0.7)]"
        >
          {nilai}
        </motion.div>
      </div>
    </div>
  );
}
