'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Play, RotateCcw } from 'lucide-react';
import { useMode } from '@/components/ModeProvider';
import { aksiSesi, pesertaSesi, sesiJudul } from '@/content/demo';
import { DemoFrame, Segmented, useToast } from './DemoFrame';

type Status = 'belum' | 'hadir' | 'terlambat' | 'izin' | 'sakit' | 'alpa';
type Tab = 'sesi' | 'laporan';

const DURASI = 90; // menit sesi
const LANGKAH = 3; // menit per detak simulasi
const JEDA = 380; // milidetik antar detak
const BATAS_TERLAMBAT = 15;
const TARGET_KONTRIBUSI = 4;

const gaya: Record<Status, { label: string; kelas: string }> = {
  belum: { label: 'Belum masuk', kelas: 'border-navy-100 bg-navy-50 text-navy-500' },
  hadir: { label: 'Hadir', kelas: 'border-emerald-200 bg-emerald-50 text-ok' },
  terlambat: { label: 'Terlambat', kelas: 'border-sun-300 bg-sun-100 text-sun-700' },
  izin: { label: 'Izin', kelas: 'border-navy-200 bg-navy-100 text-navy-800' },
  sakit: { label: 'Sakit', kelas: 'border-navy-200 bg-navy-100 text-navy-800' },
  alpa: { label: 'Alpa', kelas: 'border-red-200 bg-red-50 text-pen' },
};

const berikutnya: Record<Status, Status> = {
  belum: 'hadir',
  hadir: 'izin',
  terlambat: 'izin',
  izin: 'sakit',
  sakit: 'alpa',
  alpa: 'hadir',
};

const jam = (menit: number) => {
  const total = 9 * 60 + menit;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}.${String(total % 60).padStart(2, '0')}`;
};

function unduhCsv(baris: (string | number)[][]) {
  const isi = baris.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const blob = new Blob(['﻿' + isi], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'laporan-nilai-sementara.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function PresensiDemo() {
  const { mode, v } = useMode();
  const [menit, setMenit] = useState(0);
  const [jalan, setJalan] = useState(false);
  const [koreksi, setKoreksi] = useState<Record<number, Status>>({});
  const [tab, setTab] = useState<Tab>('sesi');
  const { msg, show } = useToast();

  const fase: 'siap' | 'jalan' | 'selesai' = jalan ? 'jalan' : menit >= DURASI ? 'selesai' : 'siap';

  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => setMenit((m) => Math.min(DURASI, m + LANGKAH)), JEDA);
    return () => clearInterval(id);
  }, [jalan]);

  useEffect(() => {
    if (jalan && menit >= DURASI) {
      setJalan(false);
      show('Sesi selesai. Presensi dan keaktifan sudah terhitung.');
    }
  }, [jalan, menit, show]);

  const mulai = () => {
    setKoreksi({});
    setMenit(0);
    setJalan(true);
    setTab('sesi');
  };

  const baris = useMemo(
    () =>
      pesertaSesi.map((p, i) => {
        let status: Status = 'belum';
        if (koreksi[i]) status = koreksi[i];
        else if (fase !== 'siap' && p.masuk !== null && menit >= p.masuk)
          status = p.masuk > BATAS_TERLAMBAT ? 'terlambat' : 'hadir';
        else if (fase === 'selesai') status = 'alpa';

        const aktivitas = fase === 'siap' ? 0 : aksiSesi.filter((e) => e.i === i && e.m <= menit).length;
        const hadirIni = status === 'hadir' || status === 'terlambat' || status === 'izin' || status === 'sakit';
        const tambah = hadirIni && fase !== 'siap' ? 1 : 0;
        const total = fase === 'siap' ? 7 : 8;
        const kehadiranN = p.hadirLalu + tambah;
        const kehadiran = (kehadiranN / total) * 100;
        const partIni = Math.min(100, (aktivitas / TARGET_KONTRIBUSI) * 100);
        const partisipasi = fase === 'siap' ? p.partLalu : (p.partLalu * 7 + partIni) / 8;
        const keaktifan = Math.round(0.6 * kehadiran + 0.4 * partisipasi);
        const sementara = Math.round((p.tugas * 0.4 + keaktifan * 0.2 + p.uts * 0.15) / 0.75);
        return { ...p, status, aktivitas, kehadiranN, total, keaktifan, sementara };
      }),
    [menit, fase, koreksi],
  );

  const log = useMemo(() => {
    const masuk = pesertaSesi.flatMap((p) =>
      p.masuk === null ? [] : [{ m: p.masuk, teks: `${p.nama} masuk${p.masuk > BATAS_TERLAMBAT ? ' terlambat' : ''}` }],
    );
    const aksi = aksiSesi.map((e) => ({ m: e.m, teks: `${pesertaSesi[e.i].nama} ${e.aksi}` }));
    return [...masuk, ...aksi].sort((a, b) => a.m - b.m);
  }, []);

  const terbaru = fase === 'siap' ? [] : log.filter((l) => l.m <= menit).slice(-3).reverse();
  const rata = Math.round(baris.reduce((s, b) => s + b.keaktifan, 0) / baris.length);

  const ubahStatus = (i: number, nama: string, sekarang: Status) => {
    const baru = berikutnya[sekarang];
    setKoreksi((k) => ({ ...k, [i]: baru }));
    show(`${nama} diubah menjadi ${gaya[baru].label.toLowerCase()}. Nilai keaktifan dihitung ulang.`);
  };

  const unduh = () => {
    unduhCsv([
      ['Nama', 'Tugas (40%)', 'Keaktifan (20%)', 'UTS (15%)', 'UAS (25%)', 'Nilai sementara'],
      ...baris.map((b) => [b.nama, b.tugas, b.keaktifan, b.uts, '', b.sementara]),
    ]);
    show('Berkas laporan-nilai-sementara.csv diunduh. Buka dengan Excel.');
  };

  return (
    <DemoFrame title={`Presensi ${v.kelasContoh}`} status={msg}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-100 px-4 py-3">
        <div className="min-w-0">
          <p className="font-semibold leading-snug">{sesiJudul[mode]}</p>
          <p className="text-sm text-navy-500">
            {fase === 'siap' && 'Sesi belum dimulai'}
            {fase === 'jalan' && 'Sesi berlangsung'}
            {fase === 'selesai' && 'Sesi selesai'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl font-semibold tabular-nums" aria-label={`Pukul ${jam(menit)}`}>
            {jam(menit)}
          </span>
          <button
            type="button"
            onClick={mulai}
            disabled={jalan}
            className="inline-flex items-center gap-2 rounded-lg bg-sun-400 px-3.5 py-2 text-sm font-semibold text-navy-950 transition-colors hover:bg-sun-300 disabled:cursor-not-allowed disabled:bg-navy-100 disabled:text-navy-500"
          >
            {fase === 'selesai' ? (
              <RotateCcw className="size-4" aria-hidden />
            ) : (
              <Play className="size-4" aria-hidden />
            )}
            {fase === 'jalan' ? 'Sesi berlangsung' : fase === 'selesai' ? 'Ulangi simulasi' : 'Mulai simulasi sesi'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Segmented<Tab>
          label="Pilih tampilan"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'sesi', label: 'Rekap sesi' },
            { value: 'laporan', label: 'Laporan nilai akhir' },
          ]}
        />
        {tab === 'sesi' && (
          <p className="text-sm text-navy-600" aria-live="off">
            {fase === 'siap' && 'Tekan Mulai untuk melihat sesi 90 menit berjalan dalam sekitar 12 detik.'}
            {fase !== 'siap' && (
              <>
                <span className="font-semibold text-navy-900">Terbaru:</span>{' '}
                {terbaru[0] ? `${jam(terbaru[0].m)} ${terbaru[0].teks}` : 'menunggu aktivitas'}
              </>
            )}
          </p>
        )}
      </div>

      {tab === 'sesi' ? (
        <>
          {fase !== 'siap' && terbaru.length > 1 && (
            <ul className="mx-4 mb-3 rounded-md bg-navy-50 px-3 py-2 text-sm text-navy-600" aria-hidden>
              {terbaru.slice(1).map((l) => (
                <li key={`${l.m}-${l.teks}`}>
                  {jam(l.m)} {l.teks}
                </li>
              ))}
            </ul>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm sm:min-w-[460px]">
              <caption className="sr-only">Presensi dan keaktifan {v.pesertaKecil} pada sesi ini</caption>
              <thead className="border-y border-navy-100 bg-navy-50/60 text-navy-600">
                <tr>
                  <th scope="col" className="px-4 py-2 font-medium">
                    Nama
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Status
                  </th>
                  <th scope="col" className="hidden px-2 py-2 font-medium sm:table-cell">
                    Aktivitas
                  </th>
                  <th scope="col" className="hidden px-2 py-2 font-medium sm:table-cell">
                    Hadir
                  </th>
                  <th scope="col" className="px-4 py-2 font-medium">
                    Keaktifan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {baris.map((b, i) => (
                  <tr key={b.nama}>
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold">
                      {b.nama}
                    </th>
                    <td className="px-2 py-2.5">
                      {fase === 'selesai' ? (
                        <button
                          type="button"
                          onClick={() => ubahStatus(i, b.nama, b.status)}
                          aria-label={`Status ${b.nama}: ${gaya[b.status].label}. Klik untuk mengubah.`}
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-[filter] hover:brightness-95 ${gaya[b.status].kelas}`}
                        >
                          {gaya[b.status].label}
                        </button>
                      ) : (
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${gaya[b.status].kelas}`}>
                          {gaya[b.status].label}
                        </span>
                      )}
                    </td>
                    <td className="hidden px-2 py-2.5 sm:table-cell">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="flex gap-0.5" aria-hidden>
                          {Array.from({ length: Math.min(b.aktivitas, 6) }).map((_, k) => (
                            <span key={k} className="h-3 w-1.5 rounded-sm bg-navy-700" />
                          ))}
                        </span>
                        <span className="tabular-nums text-navy-700">{b.aktivitas}</span>
                      </span>
                    </td>
                    <td className="hidden px-2 py-2.5 tabular-nums text-navy-700 sm:table-cell">
                      {b.kehadiranN}/{b.total}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-16 rounded-full bg-navy-100" aria-hidden>
                          <span
                            className={`block h-2 rounded-full transition-[width] duration-300 ${
                              b.keaktifan < 60 ? 'bg-pen' : 'bg-navy-800'
                            }`}
                            style={{ width: `${b.keaktifan}%` }}
                          />
                        </span>
                        <span className="w-7 font-semibold tabular-nums">{b.keaktifan}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-1 px-4 py-3 text-sm text-navy-600">
            <p>
              <span className="font-semibold text-navy-900">Nilai keaktifan</span> = 60% kehadiran + 40% partisipasi.
              Rata-rata kelas: <span className="font-semibold text-navy-900">{rata}</span>.
            </p>
            <p>
              {fase === 'selesai'
                ? 'Klik status mana saja untuk mengoreksinya. Izin dan sakit tetap dihitung hadir.'
                : 'Setelah sesi selesai, status bisa dikoreksi dengan satu klik.'}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Laporan nilai akhir sementara</caption>
              <thead className="border-y border-navy-100 bg-navy-50/60 text-navy-600">
                <tr>
                  <th scope="col" className="px-4 py-2 font-medium">
                    Nama
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Tugas 40%
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    Keaktifan 20%
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    UTS 15%
                  </th>
                  <th scope="col" className="px-2 py-2 font-medium">
                    UAS 25%
                  </th>
                  <th scope="col" className="px-4 py-2 font-medium">
                    Sementara
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {baris.map((b) => (
                  <tr key={b.nama}>
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold">
                      {b.nama}
                    </th>
                    <td className="px-2 py-2.5 tabular-nums">{b.tugas}</td>
                    <td className="px-2 py-2.5 font-semibold tabular-nums">{b.keaktifan}</td>
                    <td className="px-2 py-2.5 tabular-nums">{b.uts}</td>
                    <td className="px-2 py-2.5 text-navy-400">belum ada</td>
                    <td className="px-4 py-2.5 font-display text-base font-semibold tabular-nums">{b.sementara}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <p className="max-w-md text-sm text-navy-600">
              Nilai sementara dihitung dari komponen yang sudah ada. Setelah UAS diisi, nilai akhir {v.laporan} terhitung
              penuh.
            </p>
            <button
              type="button"
              onClick={unduh}
              className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-3.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50"
            >
              <Download className="size-4" aria-hidden />
              Unduh CSV
            </button>
          </div>
        </>
      )}
    </DemoFrame>
  );
}
