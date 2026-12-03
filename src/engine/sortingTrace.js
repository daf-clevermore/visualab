function cloneItems(items, statusOverrides = {}) {
  return items.map((item, idx) => ({
    ...item,
    status: statusOverrides[idx] !== undefined ? statusOverrides[idx] : item.status,
  }));
}

function buildInitialItems(values) {
  return values.map((val, idx) => ({
    id: `sort-bar-${idx}`,
    value: val,
    status: 'default',
  }));
}

export function generateBubbleSortTrace(inputValues, sortOrder = 'asc') {
  const isAsc = sortOrder === 'asc';
  const compareOp = isAsc ? '>' : '<';
  const orderText = isAsc ? 'kecil ke besar (Ascending)' : 'besar ke kecil (Descending)';
  const edgeWord = isAsc ? 'terbesar' : 'terkecil';

  const arrText = inputValues.join(', ');
  const codeLines = [
    `int arr[] = {${arrText}};`,
    `int n = ${inputValues.length};`,
    'for (int i = 0; i < n - 1; i++) {',
    '  for (int j = 0; j < n - 1 - i; j++) {',
    `    if (arr[j] ${compareOp} arr[j + 1]) {`,
    '      int temp = arr[j];',
    '      arr[j] = arr[j + 1];',
    '      arr[j + 1] = temp;',
    '    }',
    '  }',
    '}',
  ];

  const frames = [];
  let items = buildInitialItems(inputValues);
  const total = items.length;
  const sortedIndices = new Set();
  let comparisons = 0;
  let swaps = 0;

  const pushFrame = ({
    activeLine,
    explanation,
    variables,
    overrides = {},
    pointers = {},
    soundCue = null,
  }) => {
    const statusMap = {};
    for (let k = 0; k < total; k++) {
      statusMap[k] = sortedIndices.has(k) ? 'sorted' : 'default';
    }
    Object.assign(statusMap, overrides);

    frames.push({
      stepIndex: frames.length,
      activeLine,
      soundCue,
      visualState: {
        items: cloneItems(items, statusMap),
        pointers,
        algorithm: 'bubble',
        sortOrder,
      },
      variables: { ...variables },
      explanation,
      stats: {
        comparisons,
        swaps,
      },
    });
  };

  pushFrame({
    activeLine: 1,
    explanation: `Bubble Sort akan mengurutkan array dari ${orderText} dengan membandingkan dua tetangga bersebelahan secara berulang.`,
    variables: { n: total, arah: isAsc ? 'Asc ↑' : 'Desc ↓', i: '-', j: '-' },
    soundCue: { type: 'step' },
  });

  for (let i = 0; i < total - 1; i++) {
    pushFrame({
      activeLine: 3,
      explanation: `Mulai putaran luar ke-${i + 1} (i = ${i}). Angka ${edgeWord} yang tersisa akan didorong sampai ujung kanan.`,
      variables: { i, j: '-', batasKanan: total - 1 - i },
      soundCue: { type: 'step' },
    });

    for (let j = 0; j < total - 1 - i; j++) {
      comparisons += 1;
      const leftVal = items[j].value;
      const rightVal = items[j + 1].value;
      const shouldSwap = isAsc ? leftVal > rightVal : leftVal < rightVal;

      pushFrame({
        activeLine: 5,
        explanation: `Bandingkan arr[${j}] (${leftVal}) dengan arr[${j + 1}] (${rightVal}). Apakah ${leftVal} ${compareOp} ${rightVal}?`,
        variables: { i, j, kiri: leftVal, kanan: rightVal },
        overrides: { [j]: 'comparing', [j + 1]: 'comparing' },
        pointers: { j, nextJ: j + 1 },
        soundCue: { type: 'compare', value: leftVal, secondaryValue: rightVal },
      });

      if (shouldSwap) {
        swaps += 1;
        const temp = items[j];
        items[j] = items[j + 1];
        items[j + 1] = temp;

        pushFrame({
          activeLine: 7,
          explanation: `BENAR! Karena ${leftVal} ${compareOp} ${rightVal}, kita tukar posisi keduanya memakai variabel bantuan temp = ${leftVal}.`,
          variables: { i, j, temp: leftVal, kiri: items[j].value, kanan: items[j + 1].value },
          overrides: { [j]: 'swapping', [j + 1]: 'swapping' },
          pointers: { j, nextJ: j + 1 },
          soundCue: { type: 'swap', value: rightVal, secondaryValue: leftVal },
        });
      } else {
        pushFrame({
          activeLine: 5,
          explanation: `TIDAK. Urutan ${leftVal} dan ${rightVal} sudah sesuai mode ${isAsc ? 'Ascending' : 'Descending'}, jadi tidak perlu ditukar.`,
          variables: { i, j, kiri: leftVal, kanan: rightVal },
          overrides: { [j]: 'default', [j + 1]: 'default' },
          pointers: { j, nextJ: j + 1 },
          soundCue: { type: 'tick' },
        });
      }
    }

    sortedIndices.add(total - 1 - i);
    pushFrame({
      activeLine: 10,
      explanation: `Putaran ke-${i + 1} selesai! Balok ${items[total - 1 - i].value} sudah duduk rapi di posisi akhirnya (hijau).`,
      variables: { i, sudahRapi: sortedIndices.size },
      soundCue: { type: 'lock', value: items[total - 1 - i].value },
    });
  }

  sortedIndices.add(0);
  pushFrame({
    activeLine: 11,
    explanation: `Selesai! Semua balok terurut rapi secara ${orderText} dengan ${comparisons} perbandingan dan ${swaps} pertukaran.`,
    variables: { status: 'Selesai', arah: isAsc ? 'Asc ↑' : 'Desc ↓', totalRapi: total },
    soundCue: { type: 'success' },
  });

  return {
    codeLines,
    fileName: 'bubbleSort.c',
    frames,
  };
}

export function generateSelectionSortTrace(inputValues, sortOrder = 'asc') {
  const isAsc = sortOrder === 'asc';
  const targetVar = isAsc ? 'minIndex' : 'maxIndex';
  const compareOp = isAsc ? '<' : '>';
  const extremeWord = isAsc ? 'paling kecil' : 'paling besar';
  const orderText = isAsc ? 'kecil ke besar (Ascending)' : 'besar ke kecil (Descending)';

  const arrText = inputValues.join(', ');
  const codeLines = [
    `int arr[] = {${arrText}};`,
    `int n = ${inputValues.length};`,
    'for (int i = 0; i < n - 1; i++) {',
    `  int ${targetVar} = i;`,
    '  for (int j = i + 1; j < n; j++) {',
    `    if (arr[j] ${compareOp} arr[${targetVar}]) {`,
    `      ${targetVar} = j;`,
    '    }',
    '  }',
    '  int temp = arr[i];',
    `  arr[i] = arr[${targetVar}];`,
    `  arr[${targetVar}] = temp;`,
    '}',
  ];

  const frames = [];
  let items = buildInitialItems(inputValues);
  const total = items.length;
  const sortedIndices = new Set();
  let comparisons = 0;
  let swaps = 0;

  const pushFrame = ({
    activeLine,
    explanation,
    variables,
    overrides = {},
    pointers = {},
    soundCue = null,
  }) => {
    const statusMap = {};
    for (let k = 0; k < total; k++) {
      statusMap[k] = sortedIndices.has(k) ? 'sorted' : 'default';
    }
    Object.assign(statusMap, overrides);

    frames.push({
      stepIndex: frames.length,
      activeLine,
      soundCue,
      visualState: {
        items: cloneItems(items, statusMap),
        pointers,
        algorithm: 'selection',
        sortOrder,
      },
      variables: { ...variables },
      explanation,
      stats: {
        comparisons,
        swaps,
      },
    });
  };

  pushFrame({
    activeLine: 1,
    explanation: `Selection Sort (${orderText}) mencari elemen ${extremeWord} di sisa array pada tiap putaran, lalu menukarnya ke depan.`,
    variables: { n: total, arah: isAsc ? 'Asc ↑' : 'Desc ↓', i: '-', [targetVar]: '-' },
    soundCue: { type: 'step' },
  });

  for (let i = 0; i < total - 1; i++) {
    let bestIdx = i;

    pushFrame({
      activeLine: 4,
      explanation: `Putaran ke-${i + 1}: anggap sementara arr[${i}] (${items[i].value}) adalah yang ${extremeWord} (${targetVar} = ${i}).`,
      variables: { i, [targetVar]: bestIdx, kandidatTerbaik: items[bestIdx].value, j: '-' },
      overrides: { [bestIdx]: 'comparing' },
      pointers: { i, extremeIndex: bestIdx },
      soundCue: { type: 'compare', value: items[bestIdx].value },
    });

    for (let j = i + 1; j < total; j++) {
      comparisons += 1;
      const candidateVal = items[j].value;
      const currentBestVal = items[bestIdx].value;
      const isBetter = isAsc ? candidateVal < currentBestVal : candidateVal > currentBestVal;

      pushFrame({
        activeLine: 6,
        explanation: `Cek arr[${j}] (${candidateVal}). Apakah ${candidateVal} ${compareOp} arr[${bestIdx}] (${currentBestVal})?`,
        variables: { i, [targetVar]: bestIdx, j, kandidat: candidateVal },
        overrides: { [bestIdx]: 'comparing', [j]: 'comparing' },
        pointers: { i, extremeIndex: bestIdx, j },
        soundCue: { type: 'compare', value: candidateVal, secondaryValue: currentBestVal },
      });

      if (isBetter) {
        bestIdx = j;
        pushFrame({
          activeLine: 7,
          explanation: `Ketemu yang lebih ${isAsc ? 'kecil' : 'besar'}! ${candidateVal} ${compareOp} ${currentBestVal}, jadi ${targetVar} diperbarui ke ${bestIdx}.`,
          variables: { i, [targetVar]: bestIdx, j, kandidatTerbaik: candidateVal },
          overrides: { [bestIdx]: 'comparing' },
          pointers: { i, extremeIndex: bestIdx, j },
          soundCue: { type: 'lock', value: candidateVal },
        });
      }
    }

    if (bestIdx !== i) {
      swaps += 1;
      const leftVal = items[i].value;
      const rightVal = items[bestIdx].value;
      const temp = items[i];
      items[i] = items[bestIdx];
      items[bestIdx] = temp;

      pushFrame({
        activeLine: 11,
        explanation: `Tukar balok ${extremeWord} (${rightVal}) ke depan (index ${i}), bertukar dengan ${leftVal} memakai temp.`,
        variables: { i, [targetVar]: bestIdx, temp: leftVal, ditukar: `${rightVal} ↔ ${leftVal}` },
        overrides: { [i]: 'swapping', [bestIdx]: 'swapping' },
        pointers: { i, extremeIndex: bestIdx },
        soundCue: { type: 'swap', value: rightVal, secondaryValue: leftVal },
      });
    } else {
      pushFrame({
        activeLine: 10,
        explanation: `arr[${i}] (${items[i].value}) memang sudah yang ${extremeWord} di putaran ini, posisinya tetap di index ${i}.`,
        variables: { i, [targetVar]: bestIdx },
        overrides: { [i]: 'sorted' },
        pointers: { i },
        soundCue: { type: 'tick' },
      });
    }

    sortedIndices.add(i);
    pushFrame({
      activeLine: 13,
      explanation: `Balok ${items[i].value} di index ${i} sudah terkunci rapi di posisi akhirnya (hijau).`,
      variables: { i, sudahRapi: sortedIndices.size },
      soundCue: { type: 'lock', value: items[i].value },
    });
  }

  sortedIndices.add(total - 1);
  pushFrame({
    activeLine: 13,
    explanation: `Selesai! Semua balok terurut rapi secara ${orderText} dengan ${comparisons} perbandingan dan ${swaps} pertukaran.`,
    variables: { status: 'Selesai', arah: isAsc ? 'Asc ↑' : 'Desc ↓', totalRapi: total },
    soundCue: { type: 'success' },
  });

  return {
    codeLines,
    fileName: 'selectionSort.c',
    frames,
  };
}

export function generateInsertionSortTrace(inputValues, sortOrder = 'asc') {
  const isAsc = sortOrder === 'asc';
  const compareOp = isAsc ? '>' : '<';
  const orderText = isAsc ? 'kecil ke besar (Ascending)' : 'besar ke kecil (Descending)';

  const arrText = inputValues.join(', ');
  const codeLines = [
    `int arr[] = {${arrText}};`,
    `int n = ${inputValues.length};`,
    'for (int i = 1; i < n; i++) {',
    '  int key = arr[i];',
    '  int j = i - 1;',
    `  while (j >= 0 && arr[j] ${compareOp} key) {`,
    '    arr[j + 1] = arr[j]; // Geser ke kanan',
    '    j--;',
    '  }',
    '  arr[j + 1] = key; // Sisipkan di posisi pas',
    '}',
  ];

  const frames = [];
  let items = buildInitialItems(inputValues);
  const total = items.length;
  let sortedBoundary = 1;
  let comparisons = 0;
  let swaps = 0;

  const pushFrame = ({
    activeLine,
    explanation,
    variables,
    overrides = {},
    pointers = {},
    soundCue = null,
  }) => {
    const statusMap = {};
    for (let k = 0; k < total; k++) {
      statusMap[k] = k < sortedBoundary ? 'sorted' : 'default';
    }
    Object.assign(statusMap, overrides);

    frames.push({
      stepIndex: frames.length,
      activeLine,
      soundCue,
      visualState: {
        items: cloneItems(items, statusMap),
        pointers,
        algorithm: 'insertion',
        sortOrder,
      },
      variables: { ...variables },
      explanation,
      stats: {
        comparisons,
        swaps,
      },
    });
  };

  pushFrame({
    activeLine: 1,
    explanation: `Insertion Sort (${orderText}) seperti mengurutkan kartu di tangan! Kartu pertama (index 0) dianggap rapi, lalu kartu berikutnya diselipkan ke posisi pas.`,
    variables: { n: total, arah: isAsc ? 'Asc ↑' : 'Desc ↓', i: '-', key: '-', j: '-' },
    soundCue: { type: 'step' },
  });

  for (let i = 1; i < total; i++) {
    const keyVal = items[i].value;
    let keyPos = i;
    let j = i - 1;

    pushFrame({
      activeLine: 4,
      explanation: `Ambil balok di index ${i} sebagai key = ${keyVal}. Kita akan menyelipkan ${keyVal} ke bagian kiri yang sudah terurut ${isAsc ? 'naik' : 'turun'}.`,
      variables: { i, key: keyVal, j },
      overrides: { [keyPos]: 'comparing' },
      pointers: { i, keyIdx: keyPos, j },
      soundCue: { type: 'compare', value: keyVal },
    });

    while (j >= 0) {
      comparisons += 1;
      const leftVal = items[j].value;
      const shouldShift = isAsc ? leftVal > keyVal : leftVal < keyVal;

      pushFrame({
        activeLine: 6,
        explanation: `Bandingkan arr[${j}] (${leftVal}) dengan key (${keyVal}). Apakah ${leftVal} ${compareOp} ${keyVal}?`,
        variables: { i, key: keyVal, j, bandingkan: `${leftVal} ${compareOp} ${keyVal}` },
        overrides: { [j]: 'comparing', [keyPos]: 'comparing' },
        pointers: { i, keyIdx: keyPos, j },
        soundCue: { type: 'compare', value: leftVal, secondaryValue: keyVal },
      });

      if (shouldShift) {
        swaps += 1;
        const temp = items[j];
        items[j] = items[keyPos];
        items[keyPos] = temp;
        keyPos = j;

        pushFrame({
          activeLine: 7,
          explanation: `BENAR! Karena ${leftVal} ${compareOp} ${keyVal}, balok ${leftVal} bergeser ke kanan untuk memberi ruang bagi key (${keyVal}).`,
          variables: { i, key: keyVal, j, digeser: leftVal },
          overrides: { [keyPos]: 'swapping', [keyPos + 1]: 'swapping' },
          pointers: { i, keyIdx: keyPos, j },
          soundCue: { type: 'swap', value: keyVal, secondaryValue: leftVal },
        });

        j -= 1;
      } else {
        pushFrame({
          activeLine: 6,
          explanation: `TIDAK. Karena ${leftVal} tidak ${compareOp} ${keyVal}, kita berhenti menggeser karena posisi pas untuk ${keyVal} sudah ketemu!`,
          variables: { i, key: keyVal, j },
          overrides: { [keyPos]: 'found' },
          pointers: { i, keyIdx: keyPos, j },
          soundCue: { type: 'tick' },
        });
        break;
      }
    }

    sortedBoundary = i + 1;
    pushFrame({
      activeLine: 10,
      explanation: `Sisipkan key = ${keyVal} tepat di index ${keyPos}! Sekarang bagian kiri (index 0 sampai ${i}) sudah terurut rapi.`,
      variables: { i, key: keyVal, posisiBaru: keyPos },
      overrides: { [keyPos]: 'sorted' },
      pointers: { i },
      soundCue: { type: 'lock', value: keyVal },
    });
  }

  sortedBoundary = total;
  pushFrame({
    activeLine: 11,
    explanation: `Selesai! Seluruh balok tersusun rapi secara ${orderText} dengan ${comparisons} perbandingan dan ${swaps} pergeseran.`,
    variables: { status: 'Selesai', arah: isAsc ? 'Asc ↑' : 'Desc ↓', totalRapi: total },
    soundCue: { type: 'success' },
  });

  return {
    codeLines,
    fileName: 'insertionSort.c',
    frames,
  };
}

export function generateSortingTrace(algorithm, inputValues, sortOrder = 'asc') {
  if (algorithm === 'selection') {
    return generateSelectionSortTrace(inputValues, sortOrder);
  }
  if (algorithm === 'insertion') {
    return generateInsertionSortTrace(inputValues, sortOrder);
  }
  return generateBubbleSortTrace(inputValues, sortOrder);
}

export const sortingPresets = {
  random: (count = 6) => {
    const safeCount = Math.max(3, Math.min(12, Number(count) || 6));
    const nums = [];
    while (nums.length < safeCount) {
      const candidate = Math.floor(Math.random() * 86) + 10;
      if (!nums.includes(candidate)) {
        nums.push(candidate);
      }
    }
    return nums;
  },
  reversed: (count = 6) => {
    const safeCount = Math.max(3, Math.min(12, Number(count) || 6));
    const step = Math.max(5, Math.floor(78 / safeCount));
    return Array.from({ length: safeCount }, (_, idx) => 92 - idx * step);
  },
  nearlySorted: (count = 6) => {
    const safeCount = Math.max(3, Math.min(12, Number(count) || 6));
    const step = Math.max(5, Math.floor(76 / safeCount));
    const arr = Array.from({ length: safeCount }, (_, idx) => 12 + idx * step);
    const swapPos = Math.floor(safeCount / 2);
    if (swapPos > 0 && swapPos < safeCount) {
      const temp = arr[swapPos - 1];
      arr[swapPos - 1] = arr[swapPos];
      arr[swapPos] = temp;
    }
    return arr;
  },
};
