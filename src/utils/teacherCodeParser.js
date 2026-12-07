function parseNumberArrayFromBraces(codeText, varPattern) {
  const regex = new RegExp(`${varPattern}[^=]*=\\s*\\{([^}]+)\\}`);
  const match = codeText.match(regex);
  if (!match) return null;

  const numbers = match[1]
    .split(',')
    .map((part) => Number(part.trim()))
    .filter((num) => Number.isFinite(num));

  return numbers.length > 0 ? numbers : null;
}

function parseSingleNumber(codeText, pattern) {
  const match = codeText.match(pattern);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) ? val : null;
}

/**
 * Membaca perubahan parameter angka/array yang diedit pengajar pada kode C
 * agar animasi visual ikut tersinkronisasi secara otomatis.
 */
export function parseTeacherCodeOverrides(moduleId, codeText) {
  const updates = {};
  const syncedLabels = [];

  if (moduleId === 'conditional') {
    const parsedNilai = parseSingleNumber(codeText, /\bnilai\s*=\s*(-?\d+)/);
    if (parsedNilai !== null) {
      updates.conditionalNilai = Math.max(0, Math.min(100, parsedNilai));
      syncedLabels.push(`nilai = ${updates.conditionalNilai}`);
    }
  } else if (moduleId === 'looping') {
    const parsedLimit = parseSingleNumber(codeText, /\bi\s*<=\s*(-?\d+)/);
    if (parsedLimit !== null) {
      updates.loopLimitN = Math.max(0, Math.min(5, parsedLimit));
      syncedLabels.push(`batas N = ${updates.loopLimitN}`);
    }
  } else if (moduleId === 'array') {
    const parsedArr = parseNumberArrayFromBraces(codeText, '\\bloker\\b');
    if (parsedArr && parsedArr.length >= 2 && parsedArr.length <= 7) {
      updates.arrayValues = parsedArr;
      syncedLabels.push(`loker[${parsedArr.length}]`);
    }
    const parsedTarget = parseSingleNumber(codeText, /\btargetIndex\s*=\s*(\d+)/);
    if (parsedTarget !== null) {
      const maxLen = updates.arrayValues ? updates.arrayValues.length : 5;
      updates.arrayTargetIndex = Math.max(0, Math.min(maxLen - 1, parsedTarget));
      syncedLabels.push(`targetIndex = ${updates.arrayTargetIndex}`);
    }
    const parsedNewVal = parseSingleNumber(codeText, /\bnilaiBaru\s*=\s*(-?\d+)/);
    if (parsedNewVal !== null) {
      updates.arrayNewValue = Math.max(-99, Math.min(999, parsedNewVal));
      syncedLabels.push(`nilaiBaru = ${updates.arrayNewValue}`);
    }
  } else if (moduleId === 'sorting') {
    const parsedArr = parseNumberArrayFromBraces(codeText, '\\barr\\b');
    if (parsedArr && parsedArr.length >= 3 && parsedArr.length <= 12) {
      updates.sortValues = parsedArr.map((n) => Math.max(5, Math.min(99, n)));
      updates.sortSize = updates.sortValues.length;
      syncedLabels.push(`arr[${updates.sortValues.length}]`);
    } else {
      const parsedN = parseSingleNumber(codeText, /\bint\s+n\s*=\s*(\d+)/);
      if (parsedN !== null && parsedN >= 3 && parsedN <= 12) {
        updates.sortSize = parsedN;
        syncedLabels.push(`n = ${parsedN}`);
      }
    }
    if (
      /arr\[j\]\s*<\s*arr\[j\s*\+\s*1\]/.test(codeText) ||
      /arr\[j\]\s*>\s*arr\[(?:min|max)Index\]/.test(codeText) ||
      /arr\[j\]\s*<\s*key/.test(codeText)
    ) {
      updates.sortOrder = 'desc';
      syncedLabels.push('Descending');
    } else if (
      /arr\[j\]\s*>\s*arr\[j\s*\+\s*1\]/.test(codeText) ||
      /arr\[j\]\s*<\s*arr\[(?:min|max)Index\]/.test(codeText) ||
      /arr\[j\]\s*>\s*key/.test(codeText)
    ) {
      updates.sortOrder = 'asc';
      syncedLabels.push('Ascending');
    }
  } else if (moduleId === 'searching') {
    const parsedArr = parseNumberArrayFromBraces(codeText, '\\b(?:data|kartu|arr)\\b');
    if (parsedArr && parsedArr.length >= 3 && parsedArr.length <= 12) {
      updates.searchValues = parsedArr;
      updates.searchSize = parsedArr.length;
      syncedLabels.push(`data[${parsedArr.length}]`);
    }
    const parsedTarget = parseSingleNumber(codeText, /\btarget\s*=\s*(-?\d+)/);
    if (parsedTarget !== null) {
      updates.searchTarget = parsedTarget;
      syncedLabels.push(`target = ${parsedTarget}`);
    }
  } else if (moduleId === 'function') {
    const parsedJumlah = parseSingleNumber(codeText, /\bjumlahBeli\s*=\s*(\d+)/);
    if (parsedJumlah !== null) {
      updates.functionJumlah = Math.max(1, Math.min(20, parsedJumlah));
      syncedLabels.push(`jumlahBeli = ${updates.functionJumlah}`);
    }
    const parsedHarga = parseSingleNumber(codeText, /\bhargaSatuan\s*=\s*(\d+)/);
    if (parsedHarga !== null) {
      updates.functionHarga = Math.max(1000, Math.min(1000000, parsedHarga));
      syncedLabels.push(`hargaSatuan = ${updates.functionHarga}`);
    }
  }

  return { updates, syncedLabels };
}
