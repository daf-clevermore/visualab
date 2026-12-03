function makeInitialLockers(values) {
  return values.map((val, idx) => ({
    id: `locker-item-${idx}`,
    value: val,
    status: 'default',
    isEmpty: false,
  }));
}

function cloneLockers(list, statusMap = {}) {
  return list.map((item, idx) => ({
    ...item,
    status: statusMap[idx] !== undefined ? statusMap[idx] : item.status,
  }));
}

export function generateArrayTrace({
  mode = 'read',
  initialValues = [15, 28, 42, 60, 75],
  targetIndex = 2,
  newValue = 99,
}) {
  const frames = [];
  const baseValues = [...initialValues];
  const safeIndex = Math.max(0, Math.min(targetIndex, baseValues.length - 1));
  const arrayLiteral = baseValues.join(', ');
  let shifts = 0;

  if (mode === 'read') {
    const codeLines = [
      '#include <stdio.h>',
      'int main() {',
      `  int loker[${baseValues.length}] = {${arrayLiteral}};`,
      `  int targetIndex = ${safeIndex};`,
      '  int hasil = loker[targetIndex];',
      '  printf("Isi loker: %d\\n", hasil);',
      '  return 0;',
      '}',
    ];
    const items = makeInitialLockers(baseValues);

    frames.push({
      stepIndex: 0,
      activeLine: 3,
      visualState: {
        items: cloneLockers(items),
        highlightIndex: null,
        mode,
        actionLabel: 'Inisialisasi Deretan Loker',
      },
      variables: {
        panjangArray: items.length,
        targetIndex: safeIndex,
        hasil: '-',
      },
      explanation: `Komputer menyiapkan array int loker[${items.length}] berderet di memori. Ingat! Nomor index di C SELALU dimulai dari 0.`,
      stats: { shifts: 0, stepsChecked: 0 },
    });

    frames.push({
      stepIndex: 1,
      activeLine: 5,
      visualState: {
        items: cloneLockers(items, { [safeIndex]: 'checking' }),
        highlightIndex: safeIndex,
        mode,
        actionLabel: `Menuju Loker Index ${safeIndex}`,
      },
      variables: {
        panjangArray: items.length,
        targetIndex: safeIndex,
        hasil: '-',
      },
      explanation: `Karena alamat memori array berurutan, komputer langsung melompat ke loker[${safeIndex}] tanpa perlu mengecek loker sebelumnya!`,
      stats: { shifts: 0, stepsChecked: 1 },
    });

    frames.push({
      stepIndex: 2,
      activeLine: 6,
      visualState: {
        items: cloneLockers(items, { [safeIndex]: 'found' }),
        highlightIndex: safeIndex,
        mode,
        actionLabel: `Data Ditemukan: ${items[safeIndex].value}`,
      },
      variables: {
        panjangArray: items.length,
        targetIndex: safeIndex,
        hasil: items[safeIndex].value,
      },
      explanation: `Ketemu! Isi loker[${safeIndex}] adalah ${items[safeIndex].value} dan dicetak dengan printf. Akses langsung lewat index hanya butuh 1 langkah.`,
      stats: { shifts: 0, stepsChecked: 1 },
    });

    return {
      codeLines,
      fileName: 'bacaArray.c',
      frames,
    };
  }

  if (mode === 'update') {
    const codeLines = [
      '#include <stdio.h>',
      'int main() {',
      `  int loker[${baseValues.length}] = {${arrayLiteral}};`,
      `  int targetIndex = ${safeIndex};`,
      `  int nilaiBaru = ${newValue};`,
      '  loker[targetIndex] = nilaiBaru;',
      '  return 0;',
      '}',
    ];
    const items = makeInitialLockers(baseValues);
    const oldValue = items[safeIndex].value;

    frames.push({
      stepIndex: 0,
      activeLine: 3,
      visualState: {
        items: cloneLockers(items),
        highlightIndex: null,
        mode,
        actionLabel: 'Deretan Loker Awal',
      },
      variables: {
        targetIndex: safeIndex,
        nilaiLama: oldValue,
        nilaiBaru: newValue,
      },
      explanation: `Kita ingin mengubah isi loker[${safeIndex}] (yang saat ini berisi ${oldValue}) menjadi angka ${newValue}.`,
      stats: { shifts: 0, stepsChecked: 0 },
    });

    frames.push({
      stepIndex: 1,
      activeLine: 5,
      visualState: {
        items: cloneLockers(items, { [safeIndex]: 'checking' }),
        highlightIndex: safeIndex,
        mode,
        actionLabel: `Membuka Loker Index ${safeIndex}`,
      },
      variables: {
        targetIndex: safeIndex,
        nilaiLama: oldValue,
        nilaiBaru: newValue,
      },
      explanation: `Komputer langsung menuju loker[${safeIndex}] dengan membawa nilaiBaru = ${newValue}.`,
      stats: { shifts: 0, stepsChecked: 1 },
    });

    const updatedItems = items.map((item, idx) =>
      idx === safeIndex ? { ...item, value: newValue } : item
    );

    frames.push({
      stepIndex: 2,
      activeLine: 6,
      visualState: {
        items: cloneLockers(updatedItems, { [safeIndex]: 'found' }),
        highlightIndex: safeIndex,
        mode,
        actionLabel: `Loker [${safeIndex}] Diubah Jadi ${newValue}`,
      },
      variables: {
        targetIndex: safeIndex,
        nilaiLama: oldValue,
        nilaiBaru: newValue,
      },
      explanation: `Selesai! Isi loker[${safeIndex}] resmi berganti dari ${oldValue} menjadi ${newValue}. Loker lain tetap aman.`,
      stats: { shifts: 0, stepsChecked: 1 },
    });

    return {
      codeLines,
      fileName: 'ubahArray.c',
      frames,
    };
  }

  // Mode: insert (sisipkan data di tengah -> elemen kanan bergeser satu per satu!)
  const insertIdx = Math.max(0, Math.min(targetIndex, baseValues.length));
  const codeLines = [
    '#include <stdio.h>',
    'int main() {',
    `  int loker[${baseValues.length + 1}] = {${arrayLiteral}};`,
    `  int n = ${baseValues.length}, targetIndex = ${insertIdx}, nilaiBaru = ${newValue};`,
    '  for (int i = n - 1; i >= targetIndex; i--) {',
    '    loker[i + 1] = loker[i]; // Geser ke kanan',
    '  }',
    '  loker[targetIndex] = nilaiBaru;',
    '  return 0;',
    '}',
  ];

  let items = makeInitialLockers(baseValues);

  frames.push({
    stepIndex: frames.length,
    activeLine: 3,
    visualState: {
      items: cloneLockers(items),
      highlightIndex: null,
      mode,
      actionLabel: `Akan Menyisipkan ${newValue} di Index ${insertIdx}`,
    },
    variables: {
      targetIndex: insertIdx,
      nilaiBaru: newValue,
      i: '-',
    },
    explanation: `Kita ingin menyisipkan angka ${newValue} tepat di loker[${insertIdx}]. Karena loker penuh, barang di sebelah kanan harus digeser satu per satu!`,
    stats: { shifts },
  });

  items = [
    ...items,
    { id: 'locker-empty-slot', value: null, status: 'dimmed', isEmpty: true },
  ];

  frames.push({
    stepIndex: frames.length,
    activeLine: 4,
    visualState: {
      items: cloneLockers(items),
      highlightIndex: items.length - 1,
      mode,
      actionLabel: 'Menyiapkan 1 Slot Kosong di Ujung Kanan',
    },
    variables: {
      targetIndex: insertIdx,
      nilaiBaru: newValue,
      kapasitas: items.length,
    },
    explanation: `Kapasitas array disiapkan ${items.length} loker sehingga ada 1 loker kosong di index ${items.length - 1} untuk ruang pergeseran.`,
    stats: { shifts },
  });

  for (let i = baseValues.length - 1; i >= insertIdx; i--) {
    const movingVal = items[i].value;

    frames.push({
      stepIndex: frames.length,
      activeLine: 5,
      visualState: {
        items: cloneLockers(items, { [i]: 'comparing' }),
        highlightIndex: i,
        mode,
        actionLabel: `Siap Menggeser ${movingVal} ke Kanan`,
      },
      variables: {
        targetIndex: insertIdx,
        nilaiBaru: newValue,
        i,
        dataDigeser: movingVal,
      },
      explanation: `Loop mundur memilih barang ${movingVal} di loker[${i}]. Barang ini akan digeser ke loker kosong di index ${i + 1}.`,
      stats: { shifts },
    });

    const temp = items[i];
    items[i] = items[i + 1];
    items[i + 1] = temp;
    shifts += 1;

    frames.push({
      stepIndex: frames.length,
      activeLine: 6,
      visualState: {
        items: cloneLockers(items, { [i + 1]: 'swapping', [i]: 'dimmed' }),
        highlightIndex: i + 1,
        mode,
        actionLabel: `${movingVal} Bergeser ke Index ${i + 1}`,
      },
      variables: {
        targetIndex: insertIdx,
        nilaiBaru: newValue,
        i,
        dataDigeser: movingVal,
      },
      explanation: `loker[${i + 1}] = loker[${i}]! Barang ${movingVal} bergeser mulus ke index ${i + 1}, mengosongkan loker[${i}].`,
      stats: { shifts },
    });
  }

  items[insertIdx] = {
    id: 'locker-inserted-item',
    value: newValue,
    status: 'found',
    isEmpty: false,
  };

  frames.push({
    stepIndex: frames.length,
    activeLine: 8,
    visualState: {
      items: cloneLockers(items, { [insertIdx]: 'found' }),
      highlightIndex: insertIdx,
      mode,
      actionLabel: `${newValue} Berhasil Disisipkan di Index ${insertIdx}`,
    },
    variables: {
      targetIndex: insertIdx,
      nilaiBaru: newValue,
      panjangAkhir: items.length,
    },
    explanation: `Ruang di index ${insertIdx} sudah terbuka! Angka ${newValue} masuk ke loker[${insertIdx}]. Total ada ${shifts} kali pergeseran.`,
    stats: { shifts },
  });

  return {
    codeLines,
    fileName: 'sisipArray.c',
    frames,
  };
}
