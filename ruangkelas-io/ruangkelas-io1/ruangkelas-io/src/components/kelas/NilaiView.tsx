'use client';

import { useState } from 'react';
import { Download, Info } from 'lucide-react';
import { SAYA, kelas, mahasiswa, mutu, nilaiUts, predikat, type Bobot } from '@/content/kelas';
import { ProgressRing } from './ProgressRing';
import { Kartu, tombolGelap } from './bits';
import { angka, komponen, sorot, useKelas, type State } from './store';

export function NilaiView() {
  const { s } = useKelas();
  return s.peran === 'dosen' ? <BukuNilai /> : <NilaiSaya />;
}

/* ---------- Mahasiswa ---------- */

function NilaiSaya() {
  const { s } = useKelas();
  const c = komponen(s, SAYA);
  const nilai = c.sementara ?? 0;

  const baris: { nama: string; bobot?: string; nilai: number | null; catatan?: string }[] = [
    ...s.tugas.map((t, i) => ({
      nama: `Tugas ${t.no}: ${t.judul}`,
      nilai: c.skorTugas[i] ?? null,
      catatan: c.skorTugas[i] === null ? 'Belum dinilai' : undefined,
    })),
    { nama: 'Ujian tengah semester', bobot: `${s.bobot.uts}%`, nilai: c.uts },
    { nama: 'Ujian akhir semester', bobot: `${s.bobot.uas}%`, nilai: null, catatan: 'Belum dilaksanakan' },
  ];

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Kartu className="p-5 lg:col-span-4">
          <p className="text-sm text-navy-600">Nilai sementara Anda</p>
          <div className="mt-3 flex items-center gap-4">
            <ProgressRing value={nilai} size={92} stroke={9} label={mutu(nilai)} />
            <div>
              <p className="font-display text-4xl font-semibold leading-none tabular-nums">{angka(nilai)}</p>
              <p className="mt-1.5 inline-block rounded-full bg-navy-900 px-2.5 py-0.5 text-sm font-semibold text-white">
                {predikat(nilai)}
              </p>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-navy-600">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Dihitung dari komponen yang sudah dinilai. Nilai akhir menunggu UAS.
          </p>
        </Kartu>

        <Kartu className="overflow-hidden lg:col-span-8">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-50 text-navy-700">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Komponen</th>
                <th className="px-4 py-2.5 text-right font-semibold">Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {baris.map((b) => (
                <tr key={b.nama}>
                  <td className="px-4 py-3">
                    <span className="font-medium text-navy-950">{b.nama}</span>
                    {b.bobot && <span className="ml-2 text-navy-500">bobot {b.bobot}</span>}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {b.nilai === null ? (
                      <span className="text-navy-500">{b.catatan}</span>
                    ) : (
                      <span className="text-base font-semibold">{b.nilai}</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="bg-navy-50/70">
                <td className="px-4 py-3 font-semibold">
                  Tugas <span className="font-normal text-navy-500">(rata-rata, bobot {s.bobot.tugas}%)</span>
                </td>
                <td className="px-4 py-3 text-right text-base font-semibold tabular-nums">
                  {c.rataTugas === null ? '-' : angka(c.rataTugas)}
                </td>
              </tr>
            </tbody>
          </table>
        </Kartu>
      </div>
    </div>
  );
}

/* ---------- Dosen: buku nilai ---------- */

function unduhCsv(s: State) {
  const kepala = ['NIM', 'Nama', ...s.tugas.map((t) => `Tugas ${t.no}`), 'Rata-rata tugas', 'UTS', 'UAS', 'Nilai sementara', 'Mutu'];
  const baris = mahasiswa.map((m) => {
    const c = komponen(s, m.id);
    return [
      m.nim,
      m.nama,
      ...c.skorTugas.map((x) => (x === null ? '' : String(x))),
      c.rataTugas === null ? '' : angka(c.rataTugas, 2),
      String(c.uts),
      '',
      c.sementara === null ? '' : angka(c.sementara, 2),
      c.sementara === null ? '' : mutu(c.sementara),
    ];
  });
  const isi = [kepala, ...baris].map((b) => b.map((x) => `"${x.replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const blob = new Blob(['﻿', isi], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Buku nilai TI-3B.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PengaturBobot() {
  const k = useKelas();
  const { s } = k;
  const [teks, setTeks] = useState<Record<keyof Bobot, string>>({
    tugas: String(s.bobot.tugas),
    uts: String(s.bobot.uts),
    uas: String(s.bobot.uas),
  });

  const nilai = (b: keyof Bobot) => Math.max(0, Math.min(100, Number.parseInt(teks[b], 10) || 0));
  const jumlah = nilai('tugas') + nilai('uts') + nilai('uas');

  const ubah = (b: keyof Bobot, v: string) => {
    const baru = { ...teks, [b]: v.replace(/\D/g, '').slice(0, 3) };
    setTeks(baru);
    const n = (x: keyof Bobot) => Math.max(0, Math.min(100, Number.parseInt(baru[x], 10) || 0));
    if (n('tugas') + n('uts') + n('uas') === 100) k.aturBobot({ tugas: n('tugas'), uts: n('uts'), uas: n('uas') });
  };

  const kolom: { id: keyof Bobot; label: string }[] = [
    { id: 'tugas', label: 'Tugas' },
    { id: 'uts', label: 'UTS' },
    { id: 'uas', label: 'UAS' },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        {kolom.map((c) => (
          <div key={c.id}>
            <label htmlFor={`bobot-${c.id}`} className="block text-sm font-semibold">
              {c.label}
            </label>
            <span className="relative mt-1 block">
              <input
                id={`bobot-${c.id}`}
                inputMode="numeric"
                value={teks[c.id]}
                onChange={(e) => ubah(c.id, e.target.value)}
                className="w-20 rounded-lg border border-navy-200 bg-white py-2 pl-3 pr-7 text-[15px] tabular-nums"
              />
              <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-navy-500">
                %
              </span>
            </span>
          </div>
        ))}
        <p className={`pb-2 text-sm ${jumlah === 100 ? 'text-ok' : 'text-pen'}`} role="status">
          {jumlah === 100 ? 'Jumlah bobot 100%.' : `Jumlah bobot ${jumlah}%, harus 100%.`}
        </p>
      </div>
    </div>
  );
}

function BukuNilai() {
  const k = useKelas();
  const { s } = k;
  const baris = mahasiswa.map((m) => ({ m, c: komponen(s, m.id) }));
  const rata = baris.reduce((a, b) => a + (b.c.sementara ?? 0), 0) / baris.length;
  const sel = 'px-3 py-2 text-right tabular-nums';

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold">Buku nilai</h3>
          <p className="text-sm text-navy-600">
            {kelas.nama} {kelas.kode} · rata-rata kelas sementara {angka(rata)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            unduhCsv(s);
            k.tampil('Buku nilai TI-3B.csv diunduh. Bisa dibuka di Excel.');
          }}
          className={`${tombolGelap} ${sorot(s, 'ekspor')}`}
        >
          <Download className="size-4" aria-hidden />
          Unduh CSV
        </button>
      </div>

      <div className="mt-4 rounded-xl border border-navy-100 bg-navy-50/50 p-4">
        <p className="mb-3 text-sm text-navy-700">Atur bobot komponen. Nilai sementara semua mahasiswa dihitung ulang seketika.</p>
        <PengaturBobot />
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-navy-100">
        <div className="max-h-[30rem] overflow-auto">
          <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-navy-700">
                <th className="sticky left-0 top-0 z-20 border-b border-navy-100 bg-navy-50 px-3 py-2.5 font-semibold">Mahasiswa</th>
                {s.tugas.map((t) => (
                  <th key={t.id} className="sticky top-0 z-10 border-b border-navy-100 bg-navy-50 px-3 py-2.5 text-right font-semibold">
                    T{t.no}
                  </th>
                ))}
                <th className="sticky top-0 z-10 border-b border-navy-100 bg-navy-50 px-3 py-2.5 text-right font-semibold">Rata tugas</th>
                <th className="sticky top-0 z-10 border-b border-navy-100 bg-navy-50 px-3 py-2.5 text-right font-semibold">UTS</th>
                <th className="sticky top-0 z-10 border-b border-navy-100 bg-navy-50 px-3 py-2.5 text-right font-semibold">UAS</th>
                <th className="sticky top-0 z-10 border-b border-navy-100 bg-navy-100 px-3 py-2.5 text-right font-semibold text-navy-900">
                  Sementara
                </th>
                <th className="sticky top-0 z-10 border-b border-navy-100 bg-navy-100 px-3 py-2.5 text-right font-semibold text-navy-900">Mutu</th>
              </tr>
            </thead>
            <tbody>
              {baris.map(({ m, c }) => {
                const saya = m.id === SAYA;
                const latar = saya ? 'bg-sun-50' : 'bg-white';
                return (
                  <tr key={m.id}>
                    <td
                      className={`sticky left-0 z-10 whitespace-nowrap border-b border-navy-100 px-3 py-2 font-medium ${latar}`}
                    >
                      {m.nama}
                    </td>
                    {c.skorTugas.map((x, i) => (
                      <td key={i} className={`border-b border-navy-100 ${sel} ${latar}`}>
                        {x === null ? <span className="text-navy-300">-</span> : x}
                      </td>
                    ))}
                    <td className={`border-b border-navy-100 ${sel} ${latar}`}>{c.rataTugas === null ? '-' : angka(c.rataTugas)}</td>
                    <td className={`border-b border-navy-100 ${sel} ${latar}`}>{nilaiUts[m.id]}</td>
                    <td className={`border-b border-navy-100 ${sel} ${latar} text-navy-300`}>-</td>
                    <td className={`border-b border-navy-100 ${sel} font-semibold ${saya ? 'bg-sun-100' : 'bg-navy-50'}`}>
                      {c.sementara === null ? '-' : angka(c.sementara)}
                    </td>
                    <td className={`border-b border-navy-100 ${sel} font-semibold ${saya ? 'bg-sun-100' : 'bg-navy-50'}`}>
                      {c.sementara === null ? '-' : mutu(c.sementara)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-sm text-navy-600">
        Baris Alya Putri diberi warna kuning. Beri nilai tugasnya di langkah 3, lalu lihat angkanya berubah di sini.
      </p>
    </div>
  );
}
