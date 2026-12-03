export function generateConditionalTrace(inputNilai = 75) {
  const nilai = Math.max(0, Math.min(100, Number(inputNilai) || 0));

  const codeLines = [
    '#include <stdio.h>',
    'int main() {',
    `  int nilai = ${nilai};`,
    '  if (nilai >= 80) {',
    '    printf("Predikat A (Sangat Baik)\\n");',
    '  } else if (nilai >= 60) {',
    '    printf("Predikat B (Baik)\\n");',
    '  } else {',
    '    printf("Predikat C (Perlu Belajar Lagi)\\n");',
    '  }',
    '  return 0;',
    '}',
  ];

  const frames = [];
  let checks = 0;

  // Langkah 0: Bola masuk dari atas
  frames.push({
    stepIndex: frames.length,
    activeLine: 3,
    visualState: {
      nilai,
      orbPosition: 'start',
      gate1Status: 'default',
      gate2Status: 'default',
      resultBranch: null,
      takenPaths: [],
    },
    variables: { nilai, predikat: '-' },
    explanation: `Bola data membawa int nilai = ${nilai} masuk dari gerbang awal. Komputer akan memilih SATU cabang if/else yang cocok.`,
    stats: { checks },
  });

  // Langkah 1: Cek Gerbang 1 (nilai >= 80)
  checks += 1;
  frames.push({
    stepIndex: frames.length,
    activeLine: 4,
    visualState: {
      nilai,
      orbPosition: 'gate1',
      gate1Status: 'checking',
      gate2Status: 'default',
      resultBranch: null,
      takenPaths: ['start-gate1'],
    },
    variables: { nilai, syarat1: `${nilai} >= 80 ?`, predikat: '-' },
    explanation: `Bola tiba di Gerbang 1: apakah ${nilai} >= 80? Komputer sedang memeriksa kondisi if pertama.`,
    stats: { checks },
  });

  if (nilai >= 80) {
    frames.push({
      stepIndex: frames.length,
      activeLine: 4,
      visualState: {
        nilai,
        orbPosition: 'gate1',
        gate1Status: 'true',
        gate2Status: 'dimmed',
        resultBranch: null,
        takenPaths: ['start-gate1'],
      },
      variables: { nilai, syarat1: true, predikat: '-' },
      explanation: `BENAR! Karena ${nilai} >= 80, Gerbang 1 menyala HIJAU dan terbuka. Cabang else if dan else di bawah otomatis dilewati!`,
      stats: { checks },
    });

    frames.push({
      stepIndex: frames.length,
      activeLine: 5,
      visualState: {
        nilai,
        orbPosition: 'outputA',
        gate1Status: 'true',
        gate2Status: 'dimmed',
        resultBranch: 'A',
        takenPaths: ['start-gate1', 'gate1-outputA'],
      },
      variables: { nilai, predikat: 'Predikat A' },
      explanation: `Bola meluncur masuk ke jalur Predikat A! Fungsi printf mencetak "Predikat A (Sangat Baik)".`,
      stats: { checks },
    });

    frames.push({
      stepIndex: frames.length,
      activeLine: 11,
      visualState: {
        nilai,
        orbPosition: 'outputA',
        gate1Status: 'true',
        gate2Status: 'dimmed',
        resultBranch: 'A',
        takenPaths: ['start-gate1', 'gate1-outputA'],
        finished: true,
      },
      variables: { nilai, predikat: 'Predikat A' },
      explanation: `Program mencapai return 0 dan selesai! Dengan nilai ${nilai}, hanya cabang pertama yang dijalankan.`,
      stats: { checks },
    });

    return { codeLines, fileName: 'percabanganNilai.c', frames };
  }

  // Gerbang 1 SALAH -> lanjut ke Gerbang 2
  frames.push({
    stepIndex: frames.length,
    activeLine: 4,
    visualState: {
      nilai,
      orbPosition: 'gate1',
      gate1Status: 'false',
      gate2Status: 'default',
      resultBranch: null,
      takenPaths: ['start-gate1'],
    },
    variables: { nilai, syarat1: false, predikat: '-' },
    explanation: `SALAH! Karena ${nilai} tidak >= 80, Gerbang 1 menyala MERAH (tertutup). Bola memantul menuju cabang else if.`,
    stats: { checks },
  });

  checks += 1;
  frames.push({
    stepIndex: frames.length,
    activeLine: 6,
    visualState: {
      nilai,
      orbPosition: 'gate2',
      gate1Status: 'false',
      gate2Status: 'checking',
      resultBranch: null,
      takenPaths: ['start-gate1', 'gate1-gate2'],
    },
    variables: { nilai, syarat2: `${nilai} >= 60 ?`, predikat: '-' },
    explanation: `Bola tiba di Gerbang 2 (else if): apakah ${nilai} >= 60? Mari kita periksa syarat kedua.`,
    stats: { checks },
  });

  if (nilai >= 60) {
    frames.push({
      stepIndex: frames.length,
      activeLine: 6,
      visualState: {
        nilai,
        orbPosition: 'gate2',
        gate1Status: 'false',
        gate2Status: 'true',
        resultBranch: null,
        takenPaths: ['start-gate1', 'gate1-gate2'],
      },
      variables: { nilai, syarat2: true, predikat: '-' },
      explanation: `BENAR! Karena ${nilai} >= 60, Gerbang 2 menyala HIJAU (terbuka)! Cabang else di bawah tidak akan dijalankan.`,
      stats: { checks },
    });

    frames.push({
      stepIndex: frames.length,
      activeLine: 7,
      visualState: {
        nilai,
        orbPosition: 'outputB',
        gate1Status: 'false',
        gate2Status: 'true',
        resultBranch: 'B',
        takenPaths: ['start-gate1', 'gate1-gate2', 'gate2-outputB'],
      },
      variables: { nilai, predikat: 'Predikat B' },
      explanation: `Bola masuk ke jalur Predikat B! Fungsi printf mencetak "Predikat B (Baik)".`,
      stats: { checks },
    });

    frames.push({
      stepIndex: frames.length,
      activeLine: 11,
      visualState: {
        nilai,
        orbPosition: 'outputB',
        gate1Status: 'false',
        gate2Status: 'true',
        resultBranch: 'B',
        takenPaths: ['start-gate1', 'gate1-gate2', 'gate2-outputB'],
        finished: true,
      },
      variables: { nilai, predikat: 'Predikat B' },
      explanation: `Program mencapai return 0 dan selesai! Nilai ${nilai} menghasilkan "Predikat B".`,
      stats: { checks },
    });

    return { codeLines, fileName: 'percabanganNilai.c', frames };
  }

  // Gerbang 2 SALAH -> masuk jalur ELSE
  frames.push({
    stepIndex: frames.length,
    activeLine: 6,
    visualState: {
      nilai,
      orbPosition: 'gate2',
      gate1Status: 'false',
      gate2Status: 'false',
      resultBranch: null,
      takenPaths: ['start-gate1', 'gate1-gate2'],
    },
    variables: { nilai, syarat2: false, predikat: '-' },
    explanation: `SALAH lagi! Karena ${nilai} < 60, Gerbang 2 juga menyala MERAH (tertutup). Bola otomatis masuk ke cabang else.`,
    stats: { checks },
  });

  frames.push({
    stepIndex: frames.length,
    activeLine: 9,
    visualState: {
      nilai,
      orbPosition: 'outputC',
      gate1Status: 'false',
      gate2Status: 'false',
      resultBranch: 'C',
      takenPaths: ['start-gate1', 'gate1-gate2', 'gate2-outputC'],
    },
    variables: { nilai, predikat: 'Predikat C' },
    explanation: `Karena semua syarat di atas salah, bola masuk ke cabang else dan printf mencetak "Predikat C (Perlu Belajar Lagi)".`,
    stats: { checks },
  });

  frames.push({
    stepIndex: frames.length,
    activeLine: 11,
    visualState: {
      nilai,
      orbPosition: 'outputC',
      gate1Status: 'false',
      gate2Status: 'false',
      resultBranch: 'C',
      takenPaths: ['start-gate1', 'gate1-gate2', 'gate2-outputC'],
      finished: true,
    },
    variables: { nilai, predikat: 'Predikat C' },
    explanation: `Program selesai (return 0)! Cabang else selalu menjadi jalan terakhir ketika semua kondisi if bernilai salah.`,
    stats: { checks },
  });

  return { codeLines, fileName: 'percabanganNilai.c', frames };
}
