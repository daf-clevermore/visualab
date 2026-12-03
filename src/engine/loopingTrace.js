export function generateLoopingTrace(loopType = 'for', limitN = 3) {
  const n = Math.max(0, Math.min(5, Number(limitN)));
  const frames = [];
  let iterations = 0;

  if (loopType === 'for') {
    const codeLines = [
      '#include <stdio.h>',
      'int main() {',
      '  int total = 0;',
      `  for (int i = 1; i <= ${n}; i++) {`,
      '    total = total + i; // Tambah tabungan',
      '  }',
      '  printf("Total: %d\\n", total);',
      '  return 0;',
      '}',
    ];

    let total = 0;
    let i = 1;

    frames.push({
      stepIndex: frames.length,
      activeLine: 3,
      visualState: {
        loopType,
        n,
        activeStation: 'start',
        conditionResult: null,
        i,
        total,
        finished: false,
      },
      variables: { i: 1, total: 0, batasN: n },
      explanation: `Start! Pelari bersiap di garis awal dengan int i = 1 dan celengan int total = 0. Target putaran sampai i <= ${n}.`,
      stats: { iterations },
    });

    while (true) {
      const condOk = i <= n;
      frames.push({
        stepIndex: frames.length,
        activeLine: 4,
        visualState: {
          loopType,
          n,
          activeStation: 'condition',
          conditionResult: condOk,
          i,
          total,
          finished: false,
        },
        variables: { i, total, syarat: `${i} <= ${n} (${condOk ? 'Benar' : 'Salah'})` },
        explanation: condOk
          ? `Gerbang Tiket memeriksa: apakah ${i} <= ${n}? BENAR! Gerbang terbuka hijau, pelari masuk lintasan.`
          : `Gerbang Tiket memeriksa: apakah ${i} <= ${n}? SALAH! Gerbang merah tertutup, pelari keluar dari perulangan for.`,
        stats: { iterations },
      });

      if (!condOk) break;

      iterations += 1;
      const prevTotal = total;
      total += i;

      frames.push({
        stepIndex: frames.length,
        activeLine: 5,
        visualState: {
          loopType,
          n,
          activeStation: 'action',
          conditionResult: true,
          i,
          total,
          finished: false,
        },
        variables: { i, total, putaranKe: iterations },
        explanation: `Pos Aksi (Putaran #${iterations}): masukkan angka ${i} ke celengan. total = ${prevTotal} + ${i} = ${total}.`,
        stats: { iterations },
      });

      const prevI = i;
      i += 1;
      frames.push({
        stepIndex: frames.length,
        activeLine: 4,
        visualState: {
          loopType,
          n,
          activeStation: 'increment',
          conditionResult: null,
          i,
          total,
          finished: false,
        },
        variables: { i, total, putaranKe: iterations },
        explanation: `Pos Langkah Berikutnya (i++): nilai i naik dari ${prevI} menjadi ${i}. Pelari berputar kembali ke Gerbang Tiket!`,
        stats: { iterations },
      });
    }

    frames.push({
      stepIndex: frames.length,
      activeLine: 7,
      visualState: {
        loopType,
        n,
        activeStation: 'finish',
        conditionResult: false,
        i,
        total,
        finished: true,
      },
      variables: { i, total, status: 'Selesai' },
      explanation: `Loop for selesai! Setelah ${iterations} putaran, printf mencetak hasil akhir total = ${total}.`,
      stats: { iterations },
    });

    return { codeLines, fileName: 'loopFor.c', frames };
  }

  if (loopType === 'while') {
    const codeLines = [
      '#include <stdio.h>',
      'int main() {',
      '  int total = 0, i = 1;',
      `  while (i <= ${n}) {`,
      '    total = total + i;',
      '    i++;',
      '  }',
      '  printf("Total: %d\\n", total);',
      '  return 0;',
      '}',
    ];

    let total = 0;
    let i = 1;

    frames.push({
      stepIndex: frames.length,
      activeLine: 3,
      visualState: {
        loopType,
        n,
        activeStation: 'start',
        conditionResult: null,
        i,
        total,
        finished: false,
      },
      variables: { i: 1, total: 0, batasN: n },
      explanation: `Pada loop while di C, kita siapkan dulu variabel int total = 0 dan int i = 1 sebelum masuk Gerbang Syarat.`,
      stats: { iterations },
    });

    while (true) {
      const condOk = i <= n;
      frames.push({
        stepIndex: frames.length,
        activeLine: 4,
        visualState: {
          loopType,
          n,
          activeStation: 'condition',
          conditionResult: condOk,
          i,
          total,
          finished: false,
        },
        variables: { i, total, syarat: `${i} <= ${n} (${condOk ? 'Benar' : 'Salah'})` },
        explanation: condOk
          ? `Gerbang while memeriksa: apakah ${i} <= ${n}? BENAR! Pelari boleh menjalankan isi loop.`
          : `Gerbang while memeriksa: apakah ${i} <= ${n}? SALAH! Putaran berhenti dan keluar dari loop.`,
        stats: { iterations },
      });

      if (!condOk) break;

      iterations += 1;
      const prevTotal = total;
      total += i;
      frames.push({
        stepIndex: frames.length,
        activeLine: 5,
        visualState: {
          loopType,
          n,
          activeStation: 'action',
          conditionResult: true,
          i,
          total,
          finished: false,
        },
        variables: { i, total, putaranKe: iterations },
        explanation: `Pos Aksi (Putaran #${iterations}): total = ${prevTotal} + ${i} = ${total}.`,
        stats: { iterations },
      });

      const prevI = i;
      i += 1;
      frames.push({
        stepIndex: frames.length,
        activeLine: 6,
        visualState: {
          loopType,
          n,
          activeStation: 'increment',
          conditionResult: null,
          i,
          total,
          finished: false,
        },
        variables: { i, total, putaranKe: iterations },
        explanation: `Pos Langkah Berikutnya: i++ mengubah i dari ${prevI} jadi ${i}. Jangan lupa menaikkan i agar tidak terjadi infinite loop!`,
        stats: { iterations },
      });
    }

    frames.push({
      stepIndex: frames.length,
      activeLine: 8,
      visualState: {
        loopType,
        n,
        activeStation: 'finish',
        conditionResult: false,
        i,
        total,
        finished: true,
      },
      variables: { i, total, status: 'Selesai' },
      explanation: `Loop while selesai setelah ${iterations} putaran! printf mencetak total = ${total}.`,
      stats: { iterations },
    });

    return { codeLines, fileName: 'loopWhile.c', frames };
  }

  // Mode: do-while -> Gerbang Syarat pindah ke AKHIR lintasan!
  const codeLines = [
    '#include <stdio.h>',
    'int main() {',
    '  int total = 0, i = 1;',
    '  do {',
    '    total = total + i; // Jalan dulu!',
    '    i++;',
    `  } while (i <= ${n}); // Cek di akhir`,
    '  printf("Total: %d\\n", total);',
    '  return 0;',
    '}',
  ];

  let total = 0;
  let i = 1;

  frames.push({
    stepIndex: frames.length,
    activeLine: 3,
    visualState: {
      loopType,
      n,
      activeStation: 'start',
      conditionResult: null,
      i,
      total,
      finished: false,
    },
    variables: { i: 1, total: 0, batasN: n },
    explanation: `Perhatikan posisi Gerbang Syarat di do-while! Gerbang pindah ke AKHIR lintasan, jadi Aksi PASTI jalan minimal 1 kali dulu.`,
    stats: { iterations },
  });

  while (true) {
    iterations += 1;
    const prevTotal = total;
    total += i;

    frames.push({
      stepIndex: frames.length,
      activeLine: 5,
      visualState: {
        loopType,
        n,
        activeStation: 'action',
        conditionResult: null,
        i,
        total,
        finished: false,
      },
      variables: { i, total, putaranKe: iterations },
      explanation: `Pos Aksi (Putaran #${iterations}): tanpa cek syarat dulu, komputer langsung menghitung total = ${prevTotal} + ${i} = ${total}!`,
      stats: { iterations },
    });

    const prevI = i;
    i += 1;
    frames.push({
      stepIndex: frames.length,
      activeLine: 6,
      visualState: {
        loopType,
        n,
        activeStation: 'increment',
        conditionResult: null,
        i,
        total,
        finished: false,
      },
      variables: { i, total, putaranKe: iterations },
      explanation: `Pos Langkah Berikutnya: i++ menaikkan i dari ${prevI} menjadi ${i}. Sekarang menuju Gerbang Syarat di akhir lintasan.`,
      stats: { iterations },
    });

    const condOk = i <= n;
    frames.push({
      stepIndex: frames.length,
      activeLine: 7,
      visualState: {
        loopType,
        n,
        activeStation: 'condition',
        conditionResult: condOk,
        i,
        total,
        finished: false,
      },
      variables: { i, total, syarat: `${i} <= ${n} (${condOk ? 'Benar' : 'Salah'})` },
      explanation: condOk
        ? `Gerbang Akhir memeriksa: apakah ${i} <= ${n}? BENAR! Pelari berputar lagi ke Pos Aksi.`
        : `Gerbang Akhir memeriksa: apakah ${i} <= ${n}? SALAH! Karena sudah di akhir, putaran berhenti di sini.`,
      stats: { iterations },
    });

    if (!condOk) break;
  }

  frames.push({
    stepIndex: frames.length,
    activeLine: 8,
    visualState: {
      loopType,
      n,
      activeStation: 'finish',
      conditionResult: false,
      i,
      total,
      finished: true,
    },
    variables: { i, total, status: 'Selesai' },
    explanation: `Loop do-while selesai dengan ${iterations} putaran dan total = ${total}. Coba ubah N = 0 untuk membuktikan do-while tetap berjalan 1 kali!`,
    stats: { iterations },
  });

  return { codeLines, fileName: 'loopDoWhile.c', frames };
}
