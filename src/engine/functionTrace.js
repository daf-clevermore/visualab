export function generateFunctionTrace(jumlahBeli = 3, hargaSatuan = 15000) {
  const safeJumlah = Math.max(1, Math.min(20, Number(jumlahBeli) || 1));
  const safeHarga = Math.max(1000, Math.min(1000000, Number(hargaSatuan) || 15000));
  const totalHasil = safeJumlah * safeHarga;

  const dynamicCodeLines = [
    '#include <stdio.h>',
    'int hitungHarga(int jumlah) {',
    `  int hargaSatuan = ${safeHarga};`,
    '  int total = jumlah * hargaSatuan;',
    '  return total;',
    '}',
    '',
    'int main() {',
    `  int jumlahBeli = ${safeJumlah};`,
    '  int bayar = hitungHarga(jumlahBeli);',
    '  printf("Total bayar: %d\\n", bayar);',
    '  return 0;',
    '}',
  ];

  const frames = [
    {
      stepIndex: 0,
      activeLine: 8,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'active',
            locals: {},
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: { fungsiAktif: 'main()' },
      explanation:
        'Program C selalu mulai dari fungsi int main(). Kartu tugas main() ditaruh di dasar tumpukan (Call Stack).',
      stats: { stackDepth: 1 },
    },
    {
      stepIndex: 1,
      activeLine: 9,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'active',
            locals: { jumlahBeli: safeJumlah },
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: { fungsiAktif: 'main()', jumlahBeli: safeJumlah },
      explanation: `Di dalam main(), komputer membuat variabel lokal int jumlahBeli = ${safeJumlah}. Variabel ini hanya bisa dilihat di ruang main().`,
      stats: { stackDepth: 1 },
    },
    {
      stepIndex: 2,
      activeLine: 10,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'waiting',
            locals: { jumlahBeli: safeJumlah, bayar: 'menunggu...' },
          },
          {
            id: 'frame-hitungHarga',
            name: `hitungHarga(${safeJumlah})`,
            role: 'Fungsi Dipanggil',
            status: 'active',
            locals: { jumlah: safeJumlah },
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: {
        fungsiAktif: 'hitungHarga()',
        jumlah: safeJumlah,
      },
      explanation: `main() memanggil hitungHarga(${safeJumlah})! Kartu tugas baru meluncur masuk di atas main(). Sementara itu, main() berhenti dulu menunggu hasil.`,
      stats: { stackDepth: 2 },
    },
    {
      stepIndex: 3,
      activeLine: 3,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'waiting',
            locals: { jumlahBeli: safeJumlah, bayar: 'menunggu...' },
          },
          {
            id: 'frame-hitungHarga',
            name: `hitungHarga(${safeJumlah})`,
            role: 'Fungsi Dipanggil',
            status: 'active',
            locals: { jumlah: safeJumlah, hargaSatuan: safeHarga },
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: {
        fungsiAktif: 'hitungHarga()',
        jumlah: safeJumlah,
        hargaSatuan: safeHarga,
      },
      explanation: `Komputer fokus pada kartu paling atas: hitungHarga(). Variabel lokal int hargaSatuan = ${safeHarga} dibuat terpisah dari milik main().`,
      stats: { stackDepth: 2 },
    },
    {
      stepIndex: 4,
      activeLine: 4,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'waiting',
            locals: { jumlahBeli: safeJumlah, bayar: 'menunggu...' },
          },
          {
            id: 'frame-hitungHarga',
            name: `hitungHarga(${safeJumlah})`,
            role: 'Fungsi Dipanggil',
            status: 'active',
            locals: { jumlah: safeJumlah, hargaSatuan: safeHarga, total: totalHasil },
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: {
        fungsiAktif: 'hitungHarga()',
        jumlah: safeJumlah,
        hargaSatuan: safeHarga,
        total: totalHasil,
      },
      explanation: `Komputer menghitung int total = ${safeJumlah} × ${safeHarga} = ${totalHasil}, lalu menyimpannya di ruang memori hitungHarga().`,
      stats: { stackDepth: 2 },
    },
    {
      stepIndex: 5,
      activeLine: 5,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'receiving',
            locals: { jumlahBeli: safeJumlah, bayar: 'menerima...' },
          },
          {
            id: 'frame-hitungHarga',
            name: `hitungHarga(${safeJumlah})`,
            role: 'Mengirim Hasil (return)',
            status: 'returning',
            locals: { jumlah: safeJumlah, hargaSatuan: safeHarga, total: totalHasil },
          },
        ],
        returningValue: totalHasil,
        outputMessage: null,
      },
      variables: {
        fungsiAktif: 'hitungHarga()',
        nilaiReturn: totalHasil,
      },
      explanation: `Perintah return total; mengirim hasil ${totalHasil} turun kembali ke pemanggilnya (main()). Tugas hitungHarga() hampir selesai!`,
      stats: { stackDepth: 2 },
    },
    {
      stepIndex: 6,
      activeLine: 10,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Program Utama',
            status: 'active',
            locals: { jumlahBeli: safeJumlah, bayar: totalHasil },
          },
        ],
        returningValue: null,
        outputMessage: null,
      },
      variables: {
        fungsiAktif: 'main()',
        jumlahBeli: safeJumlah,
        bayar: totalHasil,
      },
      explanation: `Kartu hitungHarga() diangkat keluar (pop) dan variabel lokalnya dihapus dari memori. Kini main() aktif kembali dengan bayar = ${totalHasil}!`,
      stats: { stackDepth: 1 },
    },
    {
      stepIndex: 7,
      activeLine: 11,
      visualState: {
        stack: [
          {
            id: 'frame-main',
            name: 'main()',
            role: 'Selesai',
            status: 'done',
            locals: { jumlahBeli: safeJumlah, bayar: totalHasil },
          },
        ],
        returningValue: null,
        outputMessage: `Total bayar: Rp ${totalHasil.toLocaleString('id-ID')}`,
      },
      variables: {
        fungsiAktif: 'main()',
        jumlahBeli: safeJumlah,
        bayar: totalHasil,
      },
      explanation: `printf mencetak "Total bayar: Rp ${totalHasil.toLocaleString('id-ID')}" ke layar, lalu program berhenti di return 0!`,
      stats: { stackDepth: 1 },
    },
  ];

  return {
    codeLines: dynamicCodeLines,
    fileName: 'callStack.c',
    frames,
  };
}
