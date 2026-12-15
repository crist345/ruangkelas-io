import { Check, FileText } from 'lucide-react';
import { CobaDiKelas } from './CobaDiKelas';
import { Container, H2 } from './ui';

const format = ['PDF', 'Word', 'PowerPoint', 'Excel', 'CSV', 'Gambar', 'Tautan'];

/* ---------- Ilustrasi kecil (bukan demo, hanya gambaran) ---------- */

function VisualKumpul() {
  const status = [
    { label: 'Belum dikumpulkan', kelas: 'bg-navy-50 text-navy-700 border-navy-200' },
    { label: 'Diserahkan', kelas: 'bg-sun-100 text-sun-700 border-sun-300' },
    { label: 'Dinilai 88', kelas: 'bg-navy-900 text-white border-navy-900' },
  ];
  return (
    <div className="rounded-2xl border border-navy-100 bg-paper p-5 sm:p-7">
      <p className="text-sm font-semibold text-navy-800">Berkas yang diterima</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {format.map((f) => (
          <li key={f} className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 bg-white px-3 py-1.5 text-sm font-medium">
            <FileText className="size-3.5 text-navy-500" aria-hidden />
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-7 text-sm font-semibold text-navy-800">Status satu tugas, dari kumpul sampai nilai</p>
      <ol className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-0">
        {status.map((s, i) => (
          <li key={s.label} className="flex items-center sm:flex-1">
            <span className={`inline-flex rounded-full border px-3.5 py-1.5 text-sm font-semibold ${s.kelas}`}>{s.label}</span>
            {i < status.length - 1 && <span aria-hidden className="mx-3 hidden h-px flex-1 bg-navy-300 sm:block" />}
          </li>
        ))}
      </ol>

      <div className="mt-7 rounded-lg bg-white px-4 py-3 text-sm text-navy-800">
        <span className="font-semibold">Kemiripan teks 12%, rendah.</span> Mahasiswa memeriksanya sebelum menekan Kumpulkan.
      </div>
    </div>
  );
}

function VisualNilai() {
  const kriteria = [
    { n: 'Isi dan analisis', b: 40, l: 4 },
    { n: 'Struktur laporan', b: 25, l: 3 },
    { n: 'Penggunaan sumber', b: 20, l: 2 },
    { n: 'Bahasa dan tata tulis', b: 15, l: 3 },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-navy-100 bg-paper p-5 sm:grid-cols-2 sm:p-7">
      <div className="ruled-paper relative overflow-hidden rounded-md border border-navy-100 pb-2 pl-10 pr-3 pt-6">
        <span aria-hidden className="absolute inset-y-0 left-7 w-px bg-pen/40" />
        <p className="font-display text-[14px] leading-8">
          Koefisien korelasi Pearson yang diperoleh sebesar <span className="hl-komentar">0,62</span>.
        </p>
        <p className="mt-1 font-hand text-[1.35rem] leading-7 text-pen">Sertakan nilai p dan ukuran sampel.</p>
        <p className="mt-6 font-display text-[14px] leading-8">
          <span className="bg-navy-100 underline decoration-navy-600 decoration-dotted decoration-2 underline-offset-4">
            Korelasi tidak berarti sebab-akibat.
          </span>
        </p>
        <p className="mb-2 text-xs text-navy-600">Mirip 58% dengan laporan lain di kelas.</p>
      </div>

      <div>
        <ul className="space-y-3">
          {kriteria.map((k) => (
            <li key={k.n}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">{k.n}</span>
                <span className="text-navy-600">bobot {k.b}%</span>
              </div>
              <span className="mt-1 flex gap-1" aria-hidden>
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= k.l ? 'bg-navy-900' : 'bg-navy-100'}`} />
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-end justify-between border-t border-navy-100 pt-3">
          <span className="text-sm text-navy-600">Nilai tugas</span>
          <span className="font-display text-4xl font-semibold leading-none tabular-nums">
            83<span className="text-lg font-medium text-navy-400">/100</span>
          </span>
        </p>
      </div>
    </div>
  );
}

function VisualBuku() {
  const baris = [
    ['Alya Putri', '86', '90', '83', '82', '84,7', 'B+'],
    ['Bagas Prakoso', '78', '81', '85', '74', '79,4', 'B+'],
    ['Citra Dewi', '91', '94', '90', '96', '92,4', 'A'],
  ];
  return (
    <div className="rounded-2xl border border-navy-100 bg-paper p-5 sm:p-7">
      <p className="text-sm font-semibold text-navy-800">Bobot yang Anda tentukan</p>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full" role="img" aria-label="Tugas 40 persen, UTS 25 persen, UAS 35 persen">
        <span className="bg-navy-900" style={{ width: '40%' }} />
        <span className="bg-sun-400" style={{ width: '25%' }} />
        <span className="bg-navy-300" style={{ width: '35%' }} />
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-navy-700">
        <li className="inline-flex items-center gap-2"><span aria-hidden className="size-2.5 bg-navy-900" />Tugas 40%</li>
        <li className="inline-flex items-center gap-2"><span aria-hidden className="size-2.5 bg-sun-400" />UTS 25%</li>
        <li className="inline-flex items-center gap-2"><span aria-hidden className="size-2.5 bg-navy-300" />UAS 35%</li>
      </ul>

      <div className="mt-5 overflow-x-auto rounded-lg bg-white">
        <table className="w-full min-w-[26rem] text-left text-sm">
          <thead className="text-navy-600">
            <tr className="border-b border-navy-100">
              <th className="px-3 py-2 font-semibold">Mahasiswa</th>
              {['T1', 'T2', 'T3', 'UTS', 'Sementara', 'Mutu'].map((h) => (
                <th key={h} className="px-3 py-2 text-right font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {baris.map((b) => (
              <tr key={b[0]} className="border-b border-navy-100 last:border-0">
                {b.map((x, i) => (
                  <td key={i} className={`px-3 py-2 ${i === 0 ? 'font-medium' : 'text-right tabular-nums'} ${i >= 5 ? 'font-semibold' : ''}`}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const blok = [
  {
    id: 'kumpul',
    judul: 'Mahasiswa mengumpulkan, statusnya selalu jelas.',
    isi: 'Unggah laporan dari HP atau laptop, periksa kemiripan teksnya, lalu kumpulkan. Salah berkas? Batalkan dan kumpulkan lagi selama belum dinilai.',
    poin: ['Berkas apa saja, termasuk tautan', 'Pemeriksaan kemiripan teks sebelum mengumpulkan', 'Tenggat dan status tugas selalu terlihat'],
    langkah: 1,
    tombol: 'Coba mengumpulkan tugas',
    Visual: VisualKumpul,
  },
  {
    id: 'nilai',
    judul: 'Dosen menilai di atas dokumennya.',
    isi: 'Dosen membaca laporan, menyorot bagian yang perlu dikomentari, mengisi rubrik, lalu mengembalikan nilai dan catatan sekaligus.',
    poin: ['Rubrik per tugas, dengan bobot per kriteria', 'Catatan langsung di dokumen, bukan di chat terpisah', 'Bagian yang mirip ditandai beserta sumbernya'],
    langkah: 2,
    tombol: 'Coba menilai tugas',
    Visual: VisualNilai,
  },
  {
    id: 'buku',
    judul: 'Buku nilai terhitung sendiri.',
    isi: 'Setiap nilai tugas yang dikembalikan langsung masuk ke buku nilai. Bobot bisa diatur, dan nilai sementara dihitung ulang seketika.',
    poin: ['Bobot tugas, UTS, dan UAS Anda yang menentukan', 'Mahasiswa melihat nilainya sendiri, dosen melihat seluruh kelas', 'Unduh CSV untuk dimasukkan ke sistem akademik'],
    langkah: 4,
    tombol: 'Coba buku nilainya',
    Visual: VisualBuku,
  },
];

export function Fitur() {
  return (
    <section id="fitur" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <H2>Tiga hal yang paling sering terjadi di kelas.</H2>
          <p className="mt-4 text-lg text-navy-700">
            Semuanya sudah bisa Anda coba di kelas contoh. Setiap tombol di bawah membawa Anda ke langkah yang sesuai.
          </p>
        </div>

        <div className="mt-14 divide-y divide-navy-100 border-t border-navy-100">
          {blok.map(({ id, judul, isi, poin, langkah, tombol, Visual }) => (
            <div key={id} className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
              <div className="lg:col-span-5">
                <h3 className="text-[1.6rem] font-semibold leading-tight">{judul}</h3>
                <p className="mt-4 text-navy-700">{isi}</p>
                <ul className="mt-5 space-y-2.5">
                  {poin.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] text-navy-900">
                      <Check className="mt-1 size-4 shrink-0 text-ok" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <CobaDiKelas
                  langkah={langkah}
                  className="mt-7 inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  {tombol}
                </CobaDiKelas>
              </div>
              <div className="min-w-0 lg:col-span-7">
                <Visual />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
