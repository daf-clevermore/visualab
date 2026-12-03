import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import {
  Shuffle,
  ArrowDownWideNarrow,
  Sparkles,
  ArrowUpNarrowWide,
} from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Workspace from './components/layout/Workspace';
import PlaybackBar from './components/layout/PlaybackBar';
import { useTracePlayer } from './hooks/useTracePlayer';

import ConditionalViz from './components/visualizers/ConditionalViz';
import LoopingViz from './components/visualizers/LoopingViz';
import ArrayViz from './components/visualizers/ArrayViz';
import SortingViz from './components/visualizers/SortingViz';
import SearchingViz from './components/visualizers/SearchingViz';
import FunctionStackViz from './components/visualizers/FunctionStackViz';

import { generateConditionalTrace } from './engine/conditionalTrace';
import { generateLoopingTrace } from './engine/loopingTrace';
import { generateArrayTrace } from './engine/arrayTrace';
import { generateSortingTrace, sortingPresets } from './engine/sortingTrace';
import {
  generateSearchingTrace,
  defaultSearchValues,
  createRandomSearchValues,
  pickMissingSearchTarget,
} from './engine/searchingTrace';
import { generateFunctionTrace } from './engine/functionTrace';
import { universalLegendItems } from './utils/colorLegend';
import { parseTeacherCodeOverrides } from './utils/teacherCodeParser';
import { playFrameSound, playSoundEffect } from './utils/soundEngine';

const defaultArrayValues = [15, 28, 42, 60, 75];
const sizeOptions = [4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState('conditional');
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('visualabDarkMode') === 'true';
  });

  useEffect(() => {
    const rootEl = document.documentElement;
    if (isDarkMode) {
      rootEl.classList.add('dark');
    } else {
      rootEl.classList.remove('dark');
    }
    window.localStorage.setItem('visualabDarkMode', String(isDarkMode));
  }, [isDarkMode]);

  // State Modul 1: Conditional
  const [conditionalNilai, setConditionalNilai] = useState(75);

  // State Modul 2: Looping
  const [loopType, setLoopType] = useState('for');
  const [loopLimitN, setLoopLimitN] = useState(3);

  // State Modul 3: Array
  const [arrayMode, setArrayMode] = useState('insert');
  const [arrayValues, setArrayValues] = useState(defaultArrayValues);
  const [arrayTargetIndex, setArrayTargetIndex] = useState(2);
  const [arrayNewValue, setArrayNewValue] = useState(99);

  // State Modul 4: Sorting (dengan kontrol ukuran N terintegrasi ke Shuffle & preset)
  const [sortAlgorithm, setSortAlgorithm] = useState('bubble');
  const [sortOrder, setSortOrder] = useState('asc');
  const [sortSize, setSortSize] = useState(6);
  const [sortValues, setSortValues] = useState([52, 18, 76, 31, 64, 24]);

  // State Modul 5: Searching (dengan kontrol ukuran N terintegrasi ke Shuffle)
  const [searchAlgorithm, setSearchAlgorithm] = useState('binary');
  const [searchSize, setSearchSize] = useState(defaultSearchValues.length);
  const [searchValues, setSearchValues] = useState(defaultSearchValues);
  const [searchTarget, setSearchTarget] = useState(56);

  // State Modul 6: Function
  const [functionJumlah, setFunctionJumlah] = useState(3);
  const [functionHarga, setFunctionHarga] = useState(15000);

  // State Mode Pengajar
  const [teacherCodeMap, setTeacherCodeMap] = useState({});

  const activeTraceKey = useMemo(() => {
    switch (activeModuleId) {
      case 'looping':
        return `looping-${loopType}`;
      case 'array':
        return `array-${arrayMode}`;
      case 'sorting':
        return `sorting-${sortAlgorithm}-${sortOrder}`;
      case 'searching':
        return `searching-${searchAlgorithm}`;
      default:
        return activeModuleId;
    }
  }, [activeModuleId, loopType, arrayMode, sortAlgorithm, sortOrder, searchAlgorithm]);

  const clearTeacherOverrideForActive = useCallback(() => {
    setTeacherCodeMap((prev) => {
      if (!prev[activeTraceKey]) return prev;
      const next = { ...prev };
      delete next[activeTraceKey];
      return next;
    });
  }, [activeTraceKey]);

  const handleChangeSortSize = useCallback(
    (nextSize) => {
      clearTeacherOverrideForActive();
      const safeSize = Math.max(3, Math.min(12, Number(nextSize) || 6));
      setSortSize(safeSize);
      setSortValues(sortingPresets.random(safeSize));
    },
    [clearTeacherOverrideForActive]
  );

  const handleChangeSearchSize = useCallback(
    (nextSize) => {
      clearTeacherOverrideForActive();
      const safeSize = Math.max(3, Math.min(12, Number(nextSize) || 8));
      const nextVals = createRandomSearchValues(safeSize);
      setSearchSize(safeSize);
      setSearchValues(nextVals);
      const sampleExisting = nextVals[Math.floor(nextVals.length * 0.65)];
      setSearchTarget(sampleExisting);
    },
    [clearTeacherOverrideForActive]
  );

  const handleShuffleSearchValues = useCallback(() => {
    clearTeacherOverrideForActive();
    const nextVals = createRandomSearchValues(searchSize);
    setSearchValues(nextVals);
    const sampleExisting = nextVals[Math.floor(nextVals.length * 0.65)];
    setSearchTarget(sampleExisting);
  }, [clearTeacherOverrideForActive, searchSize]);

  // Bangun trace pre-computed secara sinkron (Rule 1)
  const activeTrace = useMemo(() => {
    switch (activeModuleId) {
      case 'conditional':
        return generateConditionalTrace(conditionalNilai);
      case 'looping':
        return generateLoopingTrace(loopType, loopLimitN);
      case 'array':
        return generateArrayTrace({
          mode: arrayMode,
          initialValues: arrayValues,
          targetIndex: arrayTargetIndex,
          newValue: arrayNewValue,
        });
      case 'sorting':
        return generateSortingTrace(sortAlgorithm, sortValues, sortOrder);
      case 'searching':
        return generateSearchingTrace(
          searchAlgorithm,
          searchValues,
          searchTarget
        );
      case 'function':
        return generateFunctionTrace(functionJumlah, functionHarga);
      default:
        return generateConditionalTrace(conditionalNilai);
    }
  }, [
    activeModuleId,
    conditionalNilai,
    loopType,
    loopLimitN,
    arrayMode,
    arrayValues,
    arrayTargetIndex,
    arrayNewValue,
    sortAlgorithm,
    sortOrder,
    sortValues,
    searchAlgorithm,
    searchValues,
    searchTarget,
    functionJumlah,
    functionHarga,
  ]);

  const activeTeacherEntry = teacherCodeMap[activeTraceKey] || null;
  const displayedCodeLines = activeTeacherEntry
    ? activeTeacherEntry.lines
    : activeTrace.codeLines;

  const handleApplyTeacherCode = useCallback(
    (editedText) => {
      const lines = editedText.replace(/\r\n/g, '\n').split('\n');
      const { updates, syncedLabels } = parseTeacherCodeOverrides(
        activeModuleId,
        editedText
      );

      let nextTraceKey = activeTraceKey;

      if (updates.conditionalNilai !== undefined) {
        setConditionalNilai(updates.conditionalNilai);
      }
      if (updates.loopLimitN !== undefined) {
        setLoopLimitN(updates.loopLimitN);
      }
      if (updates.arrayValues !== undefined) {
        setArrayValues(updates.arrayValues);
      }
      if (updates.arrayTargetIndex !== undefined) {
        setArrayTargetIndex(updates.arrayTargetIndex);
      }
      if (updates.arrayNewValue !== undefined) {
        setArrayNewValue(updates.arrayNewValue);
      }
      if (updates.sortValues !== undefined) {
        setSortValues(updates.sortValues);
        setSortSize(updates.sortValues.length);
      } else if (updates.sortSize !== undefined) {
        setSortSize(updates.sortSize);
        setSortValues(sortingPresets.random(updates.sortSize));
      }
      if (updates.sortOrder !== undefined) {
        setSortOrder(updates.sortOrder);
        if (activeModuleId === 'sorting') {
          nextTraceKey = `sorting-${sortAlgorithm}-${updates.sortOrder}`;
        }
      }
      if (updates.searchValues !== undefined) {
        setSearchValues(updates.searchValues);
        setSearchSize(updates.searchValues.length);
      }
      if (updates.searchTarget !== undefined) {
        setSearchTarget(updates.searchTarget);
      }
      if (updates.functionJumlah !== undefined) {
        setFunctionJumlah(updates.functionJumlah);
      }
      if (updates.functionHarga !== undefined) {
        setFunctionHarga(updates.functionHarga);
      }

      setTeacherCodeMap((prev) => ({
        ...prev,
        [nextTraceKey]: {
          lines,
          syncNote: syncedLabels.join(', '),
        },
      }));
    },
    [activeModuleId, activeTraceKey, sortAlgorithm]
  );

  const player = useTracePlayer(activeTrace.frames, 1);

  const lastSpokenTraceRef = useRef({ trace: activeTrace, step: 0 });
  useEffect(() => {
    const prev = lastSpokenTraceRef.current;
    const isSameTrace = prev.trace === activeTrace;
    const stepChanged = prev.step !== player.currentStep;

    lastSpokenTraceRef.current = { trace: activeTrace, step: player.currentStep };

    if (isSoundEnabled && isSameTrace && stepChanged && player.currentFrame) {
      playFrameSound(activeModuleId, player.currentFrame, player.previousFrame);
    }
  }, [
    activeModuleId,
    activeTrace,
    isSoundEnabled,
    player.currentFrame,
    player.currentStep,
    player.previousFrame,
  ]);

  const handleToggleSound = useCallback(() => {
    setIsSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoundEffect('true');
      }
      return next;
    });
  }, []);

  const moduleMeta = useMemo(() => {
    switch (activeModuleId) {
      case 'conditional':
        return {
          title: 'Gerbang Pemeriksaan (if - else if - else)',
          subtitle: 'Bola data memilih satu cabang yang syaratnya bernilai benar.',
          legend: universalLegendItems.filter((i) => i.key !== 'dimmed'),
        };
      case 'looping':
        return {
          title: 'Lintasan Lari Berputar (Looping)',
          subtitle: 'Pelari terus berputar selama Gerbang Tiket masih terbuka.',
          legend: universalLegendItems.filter((i) => i.key !== 'dimmed'),
        };
      case 'array':
        return {
          title: 'Deretan Loker Memori (Array)',
          subtitle: 'Data tersimpan di loker bernomor urut mulai dari 0.',
          legend: universalLegendItems,
        };
      case 'sorting':
        return {
          title: `Mengurutkan Balok (${sortOrder === 'asc' ? 'Asc ↑' : 'Desc ↓'})`,
          subtitle: 'Amati perbandingan dan pergeseran balok secara langsung.',
          legend: universalLegendItems.filter((i) => i.key !== 'dimmed'),
        };
      case 'searching':
        return {
          title: 'Tebak Angka di Deretan Kartu (Searching)',
          subtitle: 'Bandingkan cek satu-satu (Linear) dengan belah dua (Binary).',
          legend: universalLegendItems,
        };
      case 'function':
        return {
          title: 'Tumpukan Kartu Tugas (Call Stack)',
          subtitle: 'Fungsi baru menumpuk di atas main() dengan variabel lokal sendiri.',
          legend: [
            { key: 'comparing', dot: 'bg-amber-400', label: 'Sedang Jalan' },
            { key: 'dimmed', dot: 'bg-slate-400', label: 'Menunggu' },
            { key: 'sorted', dot: 'bg-emerald-500', label: 'Return / Selesai' },
          ],
        };
      default:
        return { title: '', subtitle: '', legend: universalLegendItems };
    }
  }, [activeModuleId, sortOrder]);

  const existingSearchSample =
    searchValues[Math.floor(searchValues.length * 0.65)] ?? searchValues[0] ?? 56;
  const missingSearchSample = useMemo(
    () => pickMissingSearchTarget(searchValues),
    [searchValues]
  );

  const chipInputClass =
    'flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
  const selectBoxClass =
    'rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700 ring-1 ring-slate-300 focus:outline-none dark:bg-slate-900 dark:text-indigo-300 dark:ring-slate-600';
  const pillBtnClass =
    'inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer';

  const renderModuleControls = () => {
    if (activeModuleId === 'conditional') {
      return (
        <>
          <label className={chipInputClass}>
            <span>Nilai:</span>
            <input
              type="number"
              min={0}
              max={100}
              value={conditionalNilai}
              onChange={(event) => {
                clearTeacherOverrideForActive();
                const rawVal = event.target.value;
                setConditionalNilai(rawVal === '' ? 0 : Number(rawVal));
              }}
              className={`w-13 ${selectBoxClass}`}
            />
          </label>
          {[
            { val: 90, label: '90 (A)' },
            { val: 75, label: '75 (B)' },
            { val: 45, label: '45 (C)' },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => {
                clearTeacherOverrideForActive();
                setConditionalNilai(preset.val);
              }}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                conditionalNilai === preset.val
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </>
      );
    }

    if (activeModuleId === 'looping') {
      return (
        <>
          <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {['for', 'while', 'do-while'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setLoopType(type)}
                className={`rounded-md px-2 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                  loopType === type
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <label className={chipInputClass}>
            <span>N:</span>
            <select
              value={loopLimitN}
              onChange={(event) => {
                clearTeacherOverrideForActive();
                setLoopLimitN(Number(event.target.value));
              }}
              className={selectBoxClass}
            >
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num === 0 ? '0 (Coba do-while!)' : num}
                </option>
              ))}
            </select>
          </label>
        </>
      );
    }

    if (activeModuleId === 'array') {
      return (
        <>
          <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {[
              { id: 'read', label: 'Baca' },
              { id: 'update', label: 'Ubah' },
              { id: 'insert', label: 'Sisipkan' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setArrayMode(item.id)}
                className={`rounded-md px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  arrayMode === item.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className={chipInputClass}>
            <span>Idx:</span>
            <select
              value={Math.min(arrayTargetIndex, Math.max(arrayValues.length - 1, 0))}
              onChange={(event) => {
                clearTeacherOverrideForActive();
                setArrayTargetIndex(Number(event.target.value));
              }}
              className={selectBoxClass}
            >
              {arrayValues.map((_, idx) => (
                <option key={idx} value={idx}>
                  {idx}
                </option>
              ))}
            </select>
          </label>

          {arrayMode !== 'read' && (
            <label className={chipInputClass}>
              <span>Nilai:</span>
              <input
                type="number"
                min={1}
                max={99}
                value={arrayNewValue}
                onChange={(event) => {
                  clearTeacherOverrideForActive();
                  setArrayNewValue(Number(event.target.value) || 0);
                }}
                className={`w-12 ${selectBoxClass}`}
              />
            </label>
          )}
        </>
      );
    }

    if (activeModuleId === 'sorting') {
      return (
        <>
          <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {[
              { id: 'bubble', label: 'Bubble' },
              { id: 'selection', label: 'Selection' },
              { id: 'insertion', label: 'Insertion' },
            ].map((algo) => (
              <button
                key={algo.id}
                type="button"
                onClick={() => setSortAlgorithm(algo.id)}
                className={`rounded-md px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  sortAlgorithm === algo.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {algo.label}
              </button>
            ))}
          </div>

          {/* Toggle Ascending / Descending */}
          <div className="flex items-center rounded-lg bg-amber-50 p-0.5 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:ring-amber-800">
            <button
              type="button"
              onClick={() => setSortOrder('asc')}
              title="Urutkan kecil ke besar"
              className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                sortOrder === 'asc'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-amber-800 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/50'
              }`}
            >
              <ArrowUpNarrowWide className="h-3 w-3" />
              <span>Asc</span>
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('desc')}
              title="Urutkan besar ke kecil"
              className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                sortOrder === 'desc'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-amber-800 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/50'
              }`}
            >
              <ArrowDownWideNarrow className="h-3 w-3" />
              <span>Desc</span>
            </button>
          </div>

          {/* Kontrol Ukuran Array N di luar */}
          <label className={chipInputClass} title="Jumlah elemen array (n)">
            <span>n:</span>
            <select
              value={sortSize}
              onChange={(event) => handleChangeSortSize(Number(event.target.value))}
              className={selectBoxClass}
            >
              {sizeOptions.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              clearTeacherOverrideForActive();
              setSortValues(sortingPresets.random(sortSize));
            }}
            className={pillBtnClass}
          >
            <Shuffle className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
            <span>Acak</span>
          </button>

          <button
            type="button"
            onClick={() => {
              clearTeacherOverrideForActive();
              setSortValues(sortingPresets.reversed(sortSize));
            }}
            className={pillBtnClass}
          >
            <ArrowDownWideNarrow className="h-3 w-3 text-rose-500" />
            <span>Terbalik</span>
          </button>

          <button
            type="button"
            onClick={() => {
              clearTeacherOverrideForActive();
              setSortValues(sortingPresets.nearlySorted(sortSize));
            }}
            className={pillBtnClass}
          >
            <Sparkles className="h-3 w-3 text-emerald-500" />
            <span>Hampir Urut</span>
          </button>
        </>
      );
    }

    if (activeModuleId === 'searching') {
      return (
        <>
          <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {[
              { id: 'linear', label: 'Linear' },
              { id: 'binary', label: 'Binary' },
            ].map((algo) => (
              <button
                key={algo.id}
                type="button"
                onClick={() => setSearchAlgorithm(algo.id)}
                className={`rounded-md px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  searchAlgorithm === algo.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {algo.label}
              </button>
            ))}
          </div>

          {/* Kontrol Ukuran Array N di luar */}
          <label className={chipInputClass} title="Jumlah kartu (n)">
            <span>n:</span>
            <select
              value={searchSize}
              onChange={(event) => handleChangeSearchSize(Number(event.target.value))}
              className={selectBoxClass}
            >
              {sizeOptions.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleShuffleSearchValues}
            className={pillBtnClass}
          >
            <Shuffle className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
            <span>Acak</span>
          </button>

          <label className={chipInputClass}>
            <span>Cari:</span>
            <input
              type="number"
              value={searchTarget}
              onChange={(event) => {
                clearTeacherOverrideForActive();
                setSearchTarget(Number(event.target.value) || 0);
              }}
              className={`w-12 ${selectBoxClass}`}
            />
          </label>

          <button
            type="button"
            onClick={() => {
              clearTeacherOverrideForActive();
              setSearchTarget(existingSearchSample);
            }}
            className="rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800 cursor-pointer"
          >
            Ada ({existingSearchSample})
          </button>
          <button
            type="button"
            onClick={() => {
              clearTeacherOverrideForActive();
              setSearchTarget(missingSearchSample);
            }}
            className="rounded-lg bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-800 ring-1 ring-rose-200 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-800 cursor-pointer"
          >
            Tdk Ada ({missingSearchSample})
          </button>
        </>
      );
    }

    if (activeModuleId === 'function') {
      return (
        <>
          <label className={chipInputClass}>
            <span>Jumlah:</span>
            <input
              type="number"
              min={1}
              max={20}
              value={functionJumlah}
              onChange={(event) => {
                clearTeacherOverrideForActive();
                setFunctionJumlah(Math.max(1, Number(event.target.value) || 1));
              }}
              className={`w-12 ${selectBoxClass}`}
            />
          </label>
          {[2, 3, 5].map((qty) => (
            <button
              key={qty}
              type="button"
              onClick={() => {
                clearTeacherOverrideForActive();
                setFunctionJumlah(qty);
              }}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                functionJumlah === qty
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {qty} pcs
            </button>
          ))}
        </>
      );
    }

    return null;
  };

  const renderVisualizer = () => {
    const visualState = player.currentFrame?.visualState;
    switch (activeModuleId) {
      case 'conditional':
        return <ConditionalViz visualState={visualState} />;
      case 'looping':
        return <LoopingViz visualState={visualState} />;
      case 'array':
        return <ArrayViz visualState={visualState} />;
      case 'sorting':
        return <SortingViz visualState={visualState} />;
      case 'searching':
        return <SearchingViz visualState={visualState} />;
      case 'function':
        return <FunctionStackViz visualState={visualState} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 lg:h-screen lg:overflow-hidden">
      <Navbar
        activeModuleId={activeModuleId}
        onSelectModule={setActiveModuleId}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      <Workspace
        codeLines={displayedCodeLines}
        fileName={activeTrace.fileName}
        isTeacherEdited={Boolean(activeTeacherEntry)}
        teacherSyncNote={activeTeacherEntry?.syncNote || ''}
        onApplyTeacherCode={handleApplyTeacherCode}
        onResetTeacherCode={clearTeacherOverrideForActive}
        analogyTitle={moduleMeta.title}
        analogySubtitle={moduleMeta.subtitle}
        controls={renderModuleControls()}
        legendItems={moduleMeta.legend}
        currentFrame={player.currentFrame}
        previousFrame={player.previousFrame}
        currentStep={player.currentStep}
        totalSteps={player.totalSteps}
      >
        {renderVisualizer()}
      </Workspace>

      <PlaybackBar
        currentStep={player.currentStep}
        totalSteps={player.totalSteps}
        isPlaying={player.isPlaying}
        speed={player.speed}
        isSoundEnabled={isSoundEnabled}
        onReset={player.reset}
        onStepBackward={player.stepBackward}
        onTogglePlay={player.togglePlay}
        onStepForward={player.stepForward}
        onJumpToStep={player.jumpToStep}
        onChangeSpeed={player.setSpeed}
        onToggleSound={handleToggleSound}
      />
    </div>
  );
}
