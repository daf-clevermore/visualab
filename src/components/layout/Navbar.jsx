import React from 'react';
import {
  GitBranch,
  Repeat,
  LayoutGrid,
  BarChart3,
  Search,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import VisuaLabLogo from './VisuaLabLogo';

export const moduleList = [
  { id: 'conditional', number: '1', label: 'Conditional', icon: GitBranch },
  { id: 'looping', number: '2', label: 'Looping', icon: Repeat },
  { id: 'array', number: '3', label: 'Array', icon: LayoutGrid },
  { id: 'sorting', number: '4', label: 'Sorting', icon: BarChart3 },
  { id: 'searching', number: '5', label: 'Searching', icon: Search },
  { id: 'function', number: '6', label: 'Function', icon: Layers },
];

export default function Navbar({
  activeModuleId,
  onSelectModule,
  isDarkMode,
  onToggleDarkMode,
}) {
  return (
    <header className="shrink-0 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-2 px-3 py-2 lg:px-5">
        <div className="flex items-center gap-2.5">
          <VisuaLabLogo className="h-9 w-9 shrink-0 drop-shadow-xs" />
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                VisuaLab
              </h1>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                Praktikum C
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 xl:block">
              Visualisasi Logika &amp; Algoritma Dasar
            </p>
          </div>
        </div>

        <nav
          aria-label="Navigasi Modul Praktikum"
          className="flex flex-wrap items-center gap-1"
        >
          {moduleList.map((mod) => {
            const IconComponent = mod.icon;
            const isActive = activeModuleId === mod.id;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`group flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'
                }`}
              >
                <IconComponent
                  className={`h-3.5 w-3.5 ${
                    isActive
                      ? 'text-indigo-100'
                      : 'text-slate-500 group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-300'
                  }`}
                />
                <span>
                  {mod.number}. {mod.label}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700 cursor-pointer"
        >
          {isDarkMode ? (
            <>
              <Sun className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
