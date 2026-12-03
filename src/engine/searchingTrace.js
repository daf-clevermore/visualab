export const defaultSearchValues = [10, 18, 25, 34, 42, 56, 68, 81];

export function createRandomSearchValues(count = 8) {
  const safeCount = Math.max(3, Math.min(12, Number(count) || 8));
  const nums = [];
  while (nums.length < safeCount) {
    const candidate = Math.floor(Math.random() * 88) + 8;
    if (!nums.includes(candidate)) {
      nums.push(candidate);
    }
  }
  return nums.sort((a, b) => a - b);
}

export function pickMissingSearchTarget(values) {
  const set = new Set(values);
  const mid = values[Math.floor(values.length / 2)] || 45;
  for (let delta = 1; delta < 50; delta++) {
    if (!set.has(mid + delta)) return mid + delta;
    if (mid - delta > 0 && !set.has(mid - delta)) return mid - delta;
  }
  return 99;
}

function makeCards(values, statusMap = {}) {
  return values.map((val, idx) => ({
    id: `search-card-${idx}`,
    value: val,
    status: statusMap[idx] || 'default',
  }));
}

export function generateLinearSearchTrace(values, target) {
  const arrText = values.join(', ');
  const codeLines = [
    `int kartu[] = {${arrText}};`,
    `int n = ${values.length}, target = ${target};`,
    'for (int i = 0; i < n; i++) {',
    '  if (kartu[i] == target) {',
    '    return i; // Ketemu!',
    '  }',
    '}',
    'return -1; // Tidak ketemu',
  ];

  const frames = [];
  let stepsChecked = 0;
  const checkedIndices = new Set();

  const buildStatusMap = (overrides = {}) => {
    const map = {};
    for (let k = 0; k < values.length; k++) {
      map[k] = checkedIndices.has(k) ? 'dimmed' : 'default';
    }
    Object.assign(map, overrides);
    return map;
  };

  frames.push({
    stepIndex: frames.length,
    activeLine: 2,
    visualState: {
      algorithm: 'linear',
      target,
      cards: makeCards(values),
      pointers: {},
      foundIndex: null,
      done: false,
    },
    variables: { target, i: '-', status: 'Mulai mencari' },
    explanation: `Linear Search akan membuka dan memeriksa kartu satu per satu mulai dari index 0 untuk mencari target = ${target}.`,
    stats: { stepsChecked },
  });

  for (let i = 0; i < values.length; i++) {
    stepsChecked += 1;
    const currentVal = values[i];

    frames.push({
      stepIndex: frames.length,
      activeLine: 4,
      visualState: {
        algorithm: 'linear',
        target,
        cards: makeCards(values, buildStatusMap({ [i]: 'comparing' })),
        pointers: { current: i },
        foundIndex: null,
        done: false,
      },
      variables: { target, i, isiKartu: currentVal },
      explanation: `Cek kartu[${i}]: angkanya ${currentVal}. Apakah ${currentVal} == ${target}?`,
      stats: { stepsChecked },
    });

    if (currentVal === target) {
      frames.push({
        stepIndex: frames.length,
        activeLine: 5,
        visualState: {
          algorithm: 'linear',
          target,
          cards: makeCards(values, buildStatusMap({ [i]: 'found' })),
          pointers: { current: i },
          foundIndex: i,
          done: true,
        },
        variables: { target, i, hasilIndex: i },
        explanation: `KETEMU! Angka ${target} ada di kartu[${i}]. Total kartu yang dicek: ${stepsChecked} kartu.`,
        stats: { stepsChecked },
      });

      return {
        codeLines,
        fileName: 'linearSearch.c',
        frames,
      };
    }

    checkedIndices.add(i);
    frames.push({
      stepIndex: frames.length,
      activeLine: 3,
      visualState: {
        algorithm: 'linear',
        target,
        cards: makeCards(values, buildStatusMap()),
        pointers: { current: i },
        foundIndex: null,
        done: false,
      },
      variables: { target, i, isiKartu: currentVal },
      explanation: `Bukan! ${currentVal} != ${target}. Kita coret kartu ini lalu lanjut ke index berikutnya.`,
      stats: { stepsChecked },
    });
  }

  frames.push({
    stepIndex: frames.length,
    activeLine: 8,
    visualState: {
      algorithm: 'linear',
      target,
      cards: makeCards(values, buildStatusMap()),
      pointers: {},
      foundIndex: -1,
      done: true,
    },
    variables: { target, hasilIndex: -1 },
    explanation: `Semua ${stepsChecked} kartu sudah diperiksa dari kiri sampai kanan, tapi angka ${target} tidak ditemukan (return -1).`,
    stats: { stepsChecked },
  });

  return {
    codeLines,
    fileName: 'linearSearch.c',
    frames,
  };
}

export function generateBinarySearchTrace(values, target) {
  const sortedValues = [...values].sort((a, b) => a - b);
  const arrText = sortedValues.join(', ');
  const codeLines = [
    `int kartu[] = {${arrText}};`,
    `int low = 0, high = ${sortedValues.length - 1}, target = ${target};`,
    'while (low <= high) {',
    '  int mid = (low + high) / 2;',
    '  if (kartu[mid] == target) return mid;',
    '  if (kartu[mid] < target) {',
    '    low = mid + 1;  // Buang separuh kiri',
    '  } else {',
    '    high = mid - 1; // Buang separuh kanan',
    '  }',
    '}',
    'return -1; // Tidak ketemu',
  ];

  const frames = [];
  let low = 0;
  let high = sortedValues.length - 1;
  let stepsChecked = 0;

  const buildStatusMap = (activeLow, activeHigh, overrides = {}) => {
    const map = {};
    for (let k = 0; k < sortedValues.length; k++) {
      map[k] = k < activeLow || k > activeHigh ? 'dimmed' : 'default';
    }
    Object.assign(map, overrides);
    return map;
  };

  frames.push({
    stepIndex: frames.length,
    activeLine: 2,
    visualState: {
      algorithm: 'binary',
      target,
      cards: makeCards(sortedValues, buildStatusMap(low, high)),
      pointers: { low, high, mid: null },
      foundIndex: null,
      done: false,
    },
    variables: { target, low, mid: '-', high },
    explanation: `Syarat Binary Search: array harus SUDAH TERURUT. Kita pasang batas KIRI (low = ${low}) dan KANAN (high = ${high}) untuk mencari ${target}.`,
    stats: { stepsChecked },
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midVal = sortedValues[mid];
    stepsChecked += 1;

    frames.push({
      stepIndex: frames.length,
      activeLine: 4,
      visualState: {
        algorithm: 'binary',
        target,
        cards: makeCards(sortedValues, buildStatusMap(low, high, { [mid]: 'comparing' })),
        pointers: { low, high, mid },
        foundIndex: null,
        done: false,
      },
      variables: { target, low, mid, high, kartuTengah: midVal },
      explanation: `Tebak langsung di TENGAH: mid = (${low} + ${high}) / 2 = ${mid}, isinya ${midVal}. Bandingkan dengan target ${target}.`,
      stats: { stepsChecked },
    });

    if (midVal === target) {
      frames.push({
        stepIndex: frames.length,
        activeLine: 5,
        visualState: {
          algorithm: 'binary',
          target,
          cards: makeCards(sortedValues, buildStatusMap(low, high, { [mid]: 'found' })),
          pointers: { low, high, mid },
          foundIndex: mid,
          done: true,
        },
        variables: { target, low, mid, high, hasilIndex: mid },
        explanation: `KETEMU! kartu[${mid}] bernilai ${midVal}, persis sama dengan target ${target}! Hanya butuh ${stepsChecked} kali tebakan!`,
        stats: { stepsChecked },
      });

      return {
        codeLines,
        fileName: 'binarySearch.c',
        frames,
      };
    }

    if (midVal < target) {
      const nextLow = mid + 1;
      frames.push({
        stepIndex: frames.length,
        activeLine: 7,
        visualState: {
          algorithm: 'binary',
          target,
          cards: makeCards(sortedValues, buildStatusMap(nextLow, high)),
          pointers: { low: nextLow, high, mid },
          foundIndex: null,
          done: false,
        },
        variables: { target, low: nextLow, mid, high },
        explanation: `Karena ${midVal} < ${target}, separuh kiri pasti terlalu kecil! Kita coret separuh kiri dan geser KIRI (low) ke ${nextLow}.`,
        stats: { stepsChecked },
      });
      low = nextLow;
    } else {
      const nextHigh = mid - 1;
      frames.push({
        stepIndex: frames.length,
        activeLine: 9,
        visualState: {
          algorithm: 'binary',
          target,
          cards: makeCards(sortedValues, buildStatusMap(low, nextHigh)),
          pointers: { low, high: nextHigh, mid },
          foundIndex: null,
          done: false,
        },
        variables: { target, low, mid, high: nextHigh },
        explanation: `Karena ${midVal} > ${target}, separuh kanan pasti terlalu besar! Kita coret separuh kanan dan geser KANAN (high) ke ${nextHigh}.`,
        stats: { stepsChecked },
      });
      high = nextHigh;
    }
  }

  frames.push({
    stepIndex: frames.length,
    activeLine: 12,
    visualState: {
      algorithm: 'binary',
      target,
      cards: makeCards(sortedValues, buildStatusMap(1, -1)),
      pointers: { low, high, mid: null },
      foundIndex: -1,
      done: true,
    },
    variables: { target, low, high, hasilIndex: -1 },
    explanation: `Batas KIRI (${low}) melewati KANAN (${high}), artinya tidak ada kartu tersisa. Angka ${target} tidak ditemukan (return -1).`,
    stats: { stepsChecked },
  });

  return {
    codeLines,
    fileName: 'binarySearch.c',
    frames,
  };
}

export function generateSearchingTrace(algorithm, values, target) {
  if (algorithm === 'linear') {
    return generateLinearSearchTrace(values, target);
  }
  return generateBinarySearchTrace(values, target);
}
