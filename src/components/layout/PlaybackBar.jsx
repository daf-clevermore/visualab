import React, { useEffect } from 'react';
import {
  RotateCcw,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Gauge,
  Volume2,
  VolumeX,
} from 'lucide-react';

const speedOptions = [
  { value: 0.5, label: '0.5x' },
  { value: 1, label: '1x' },
  { value: 2, label: '2x' },
];

export default function PlaybackBar({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  isSoundEnabled,
  onReset,
  onStepBackward,
  onTogglePlay,
  onStepForward,
  onJumpToStep,
  onChangeSpeed,
  onToggleSound,
}) {
  const maxStep = Math.max(totalSteps - 1, 0);
  const isAtStart = currentStep <= 0;
  const isAtEnd = currentStep >= maxStep;

  useEffect(() => {
    const handleKeyDown = (event) => {
      const tagName = event.target?.tagName?.toLowerCase();
      if (tagName === 'input' || tagName === 'textarea' || tagName === 'select') {
        return;
      }

      if (event.code === 'Space') {
        event.preventDefault();
        onTogglePlay();
      } else if (event.code === 'ArrowRight') {
        event.preventDefault();
        onStepForward();
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault();
        onStepBackward();
      } else if (event.key?.toLowerCase() === 'r') {
        event.preventDefault();
        onReset();
      } else if (event.key?.toLowerCase() === 'm' && onToggleSound) {
        event.preventDefault();
        onToggleSound();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReset, onStepBackward, onStepForward, onTogglePlay, onToggleSound]);

  return (
    <footer className="shrink-0 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3 px-3 py-2 lg:px-5">
        {/* Tombol Kontrol Utama */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onReset}
            title="Ulang dari awal (R)"
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={onStepBackward}
            disabled={isAtStart}
            title="Mundur 1 Langkah (Panah Kiri)"
            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            <SkipBack className="h-3.5 w-3.5" />
            <span>Mundur</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            title="Putar / Jeda otomatis (Spasi)"
            className={`flex min-w-[96px] items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition active:scale-95 cursor-pointer ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-600'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isAtEnd ? 'Ulangi' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onStepForward}
            disabled={isAtEnd}
            title="Maju 1 Langkah (Panah Kanan)"
            className="flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900 cursor-pointer"
          >
            <span>Maju</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Slider Timeline */}
        <div className="flex min-w-[160px] flex-1 items-center gap-2.5">
          <span className="whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700 tabular-nums dark:bg-slate-800 dark:text-slate-300">
            {totalSteps > 0 ? currentStep + 1 : 0} / {totalSteps}
          </span>
          <input
            type="range"
            min={0}
            max={maxStep}
            value={currentStep}
            onChange={(event) => onJumpToStep(Number(event.target.value))}
            aria-label="Timeline langkah eksekusi"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-indigo-600 dark:bg-slate-700"
          />
        </div>

        {/* Pengatur Audio & Kecepatan */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            title={isSoundEnabled ? 'Matikan efek suara (M)' : 'Nyalakan efek suara (M)'}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              isSoundEnabled
                ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300 dark:hover:bg-indigo-900'
                : 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {isSoundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Audio</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Bisu</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-1">
            <Gauge className="hidden h-3.5 w-3.5 text-slate-400 md:block" />
            <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
              {speedOptions.map((option) => {
                const isSelected = speed === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChangeSpeed(option.value)}
                    className={`rounded-md px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                      isSelected
                        ? 'bg-white text-indigo-700 shadow-xs dark:bg-indigo-600 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
