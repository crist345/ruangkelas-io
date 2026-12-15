'use client';

import { useState } from 'react';
import { BellRing, ChevronLeft, FileText, Send, Undo2 } from 'lucide-react';
import {
  dokumenDari,
  kelas,
  mahasiswa,
  predikat,
  rubrik,
  skorDariLevel,
  type Mhs,
  type Tugas,
} from '@/content/kelas';
import { DokumenKertas } from './DokumenKertas';
import { Avatar, BerkasChip, StatusChip, tombolGelap, tombolTepi, tombolUtama } from './bits';
import { dapatkan, drafDari, ringkasan, sorot, useKelas } from './store';

type Saring = 'perlu' | 'belum' | 'dinilai' | 'semua';

const saranCepat = ['Tambahkan contoh yang konkret.', 'Perkuat dengan kutipan sumber.', 'Rapikan transisi antarparagraf.'];

export function Penilaian() {
  const k = useKelas();
  const { s } = k;
  const [saring, setSaring] = useState<Saring>('perlu');
  const tugas = s.tugas.find((t) => t.id === s.tugasId);
  if (!tugas) return null;

  const r = ringkasan(s, tugas.id);
  const lihat = (m: Mhs) => {
    const st = dapatkan(s, tugas.id, m.id).status;
    return saring === 'semua' || (saring === 'perlu' && st === 'diserahkan') || (saring === 'belum' && st === 'belum') || (saring === 'dinilai' && st === 'dinilai');
  };
  const daftar = mahasiswa.filter(lihat);
  const terpilih = mahasiswa.find((m) => m.id === s.mhsId) ?? mahasiswa[0];

  const tab: { id: Saring; label: string; n: number }[] = [
    { id: 'perlu', label: 'Perlu dinilai', n: r.diserahkan },
    { id: 'belum', label: 'Belum mengumpulkan', n: r.belum },
    { id: 'dinilai', label: 'Dinilai', n: r.dinilai },
    { id: 'semua', label: 'Semua', n: r.total },
  ];

  return (
    <div className="p-4 sm:p-6">
      <button
        type="button"
        onClick={() => k.bukaTugas(null)}
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 hover:text-navy-950"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Semua tugas
      </button>

      <h3 className="font-display text-[1.5rem] font-semibold leading-tight">
        Tugas {tugas.no}: {tugas.judul}
      </h3>
      <p className="mt-1 text-sm text-navy-600">
        Tenggat {tugas.tenggat} · {tugas.poin} poin
      </p>

      {!tugas.rubrik ? (
        <DaftarNilaiLama tugas={tugas} />
      ) : (
        <>
          <div role="tablist" aria-label="Saring mahasiswa" className="mt-5 flex flex-wrap gap-1.5">
            {tab.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={saring === t.id}
                type="button"
                onClick={() => setSaring(t.id)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${
                  saring === t.id
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-navy-200 text-navy-800 hover:bg-navy-50'
                }`}
              >
                {t.label} <span className="tabular-nums opacity-70">{t.n}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[14.5rem_minmax(0,1fr)]">
            {/* Daftar mahasiswa */}
            <div>
              <div className="lg:hidden">
                <label htmlFor="pilih-mhs" className="sr-only">
                  Pilih mahasiswa
                </label>
                <select
                  id="pilih-mhs"
                  value={terpilih?.id}
                  onChange={(e) => k.pilihMhs(e.target.value)}
                  className="w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-[15px]"
                >
                  {(daftar.length ? daftar : mahasiswa).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nama}
                    </option>
                  ))}
                </select>
              </div>
              <ul className="hidden max-h-[34rem] space-y-0.5 overflow-y-auto rounded-xl border border-navy-100 bg-white p-1.5 lg:block">
                {daftar.length === 0 && <li className="px-3 py-4 text-sm text-navy-600">Tidak ada mahasiswa di sini.</li>}
                {daftar.map((m) => {
                  const st = dapatkan(s, tugas.id, m.id);
                  const aktif = m.id === terpilih?.id;
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => k.pilihMhs(m.id)}
                        aria-current={aktif}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                          aktif ? 'bg-navy-900 text-white' : 'hover:bg-navy-50'
                        }`}
                      >
                        <Avatar nama={m.nama} ukuran="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{m.nama}</span>
                          <span className={`block text-xs ${aktif ? 'text-navy-200' : 'text-navy-500'}`}>
                            {st.status === 'dinilai' ? `Dinilai ${st.nilai?.skor}` : st.status === 'diserahkan' ? 'Perlu dinilai' : 'Belum mengumpulkan'}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Panel penilaian */}
            <div className="min-w-0">{terpilih && <PanelNilai key={`${tugas.id}:${terpilih.id}`} tugas={tugas} m={terpilih} />}</div>
          </div>
        </>
      )}
    </div>
  );
}

function PanelNilai({ tugas, m }: { tugas: Tugas; m: Mhs }) {
  const k = useKelas();
  const { s } = k;
  const p = dapatkan(s, tugas.id, m.id);
  const [dipilih, setDipilih] = useState<string | null>('c1');

  if (p.status === 'belum') {
    return (
      <div className="rounded-xl border border-dashed border-navy-200 p-8 text-center">
        <Avatar nama={m.nama} ukuran="lg" />
        <p className="mt-3 font-semibold">{m.nama} belum mengumpulkan</p>
        <p className="mt-1 text-sm text-navy-600">Tenggat {tugas.tenggat}. Anda bisa mengirim pengingat.</p>
        <button type="button" onClick={() => k.tampil(`Pengingat dikirim ke ${m.nama}.`)} className={`mt-4 ${tombolTepi}`}>
          <BellRing className="size-4" aria-hidden />
          Ingatkan
        </button>
      </div>
    );
  }

  const terkirim = p.status === 'dinilai';
  const draf = drafDari(s, tugas.id, m.id);
  const level = terkirim && p.nilai?.level ? p.nilai.level : draf.level;
  const umpan = terkirim && p.nilai ? p.nilai.umpan : draf.umpan;
  const catatan = terkirim && p.nilai?.catatan ? p.nilai.catatan : draf.catatan;
  const skor = terkirim && p.nilai ? p.nilai.skor : skorDariLevel(level);
  const dok = tugas.dokumen ? dokumenDari(m) : null;
  const mirip = dok?.tanda.find((t) => t.jenis === 'mirip')?.mirip?.persen;

  const ubah = (d: Partial<typeof draf>) => k.simpanDraf(tugas.id, m.id, { ...draf, ...d });
  const berikut = mahasiswa.find((x) => x.id !== m.id && dapatkan(s, tugas.id, x.id).status === 'diserahkan');

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-2 font-semibold">
          <Avatar nama={m.nama} ukuran="sm" />
          {m.nama}
        </span>
        <span className="text-sm text-navy-500">{m.nim}</span>
        <StatusChip status={p.status} skor={p.nilai?.skor} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        {p.berkas && <BerkasChip nama={p.berkas.nama} ukuran={p.berkas.ukuran} />}
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-ok">Tepat waktu</span>
        <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
          Kemiripan teks {p.mirip ?? 8}%
        </span>
        <span className="text-navy-500">{p.waktu}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-5">
        <div className="min-w-0 md:col-span-3">
          {dok ? (
            <DokumenKertas
              dokumen={dok}
              catatan={catatan}
              dipilih={dipilih}
              onPilih={setDipilih}
              onUbah={(id, isi) => !terkirim && ubah({ catatan: { ...draf.catatan, [id]: isi } })}
              mode={terkirim ? 'lihat' : 'nilai'}
            />
          ) : (
            <div className="grid min-h-48 place-items-center rounded-xl border border-dashed border-navy-200 bg-navy-50/50 p-6 text-center">
              <div>
                <FileText className="mx-auto size-8 text-navy-400" aria-hidden />
                <p className="mt-2 text-sm font-medium text-navy-800">{p.berkas?.nama}</p>
                <p className="mt-1 text-sm text-navy-600">Di kelas contoh, pratinjau dokumen hanya ada pada Tugas 3.</p>
              </div>
            </div>
          )}
        </div>

        <div className="md:col-span-2">
          <p className="text-sm text-navy-600">Rubrik penilaian. Pilih tingkat 1 sampai 4.</p>
          <div className="mt-3 space-y-4">
            {rubrik.map((r, i) => (
              <fieldset key={r.nama} disabled={terkirim}>
                <legend className="flex w-full items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold">{r.nama}</span>
                  <span className="text-sm text-navy-500">Bobot {r.bobot}%</span>
                </legend>
                <div role="group" aria-label={`Tingkat untuk ${r.nama}`} className="mt-1.5 grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={level[i] === l}
                      onClick={() => ubah({ level: level.map((x, kk) => (kk === i ? l : x)) })}
                      className={`rounded-md border py-1.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${
                        level[i] === l
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-navy-200 text-navy-700 enabled:hover:bg-navy-50'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <p className="mt-1 text-sm text-navy-600">{r.deskriptor[(level[i] ?? 1) - 1]}</p>
              </fieldset>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-navy-100 pt-4">
            <div>
              <p className="text-sm text-navy-600">Nilai tugas</p>
              <p className="font-display text-5xl font-semibold leading-none tabular-nums">
                {skor}
                <span className="text-xl font-medium text-navy-400">/100</span>
              </p>
            </div>
            <span className="rounded-full bg-navy-900 px-3 py-1 text-sm font-semibold text-white">{predikat(skor)}</span>
          </div>

          <div className="mt-4">
            <label htmlFor="umpan-umum" className="text-sm font-semibold">
              Umpan balik untuk mahasiswa
            </label>
            <textarea
              id="umpan-umum"
              rows={3}
              value={umpan}
              disabled={terkirim}
              onChange={(e) => ubah({ umpan: e.target.value })}
              placeholder="Tulis ringkasan penilaian Anda"
              className="mt-1.5 w-full resize-none rounded-lg border border-navy-200 px-3 py-2 text-[15px] placeholder:text-navy-400 disabled:bg-navy-50"
            />
            {!terkirim && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {saranCepat.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => ubah({ umpan: umpan ? `${umpan} ${t}` : t })}
                    className="rounded-full border border-navy-200 px-2.5 py-1 text-xs font-medium text-navy-700 hover:bg-navy-50"
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {terkirim ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-ok">
                  Nilai terkirim ke {m.nama.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={() => k.ubahNilai(tugas.id, m.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 underline decoration-navy-300 underline-offset-4 hover:decoration-navy-800"
                >
                  <Undo2 className="size-3.5" aria-hidden />
                  Ubah nilai
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => k.kembalikan(tugas.id, m.id)}
                className={`${tombolUtama} ${sorot(s, 'kembalikan')}`}
              >
                <Send className="size-4" aria-hidden />
                Kembalikan nilai
              </button>
            )}
            {mirip !== undefined && !terkirim && (
              <span className="text-xs text-navy-500">Kemiripan tertinggi: {mirip}% pada satu kalimat.</span>
            )}
          </div>

          {terkirim && berikut && (
            <button type="button" onClick={() => k.pilihMhs(berikut.id)} className={`mt-4 w-full ${tombolGelap}`}>
              Nilai berikutnya: {berikut.nama}
            </button>
          )}
          {terkirim && !berikut && (
            <p className="mt-4 text-sm text-navy-600">Semua pengumpulan yang masuk sudah {kelas.dosenSingkat} nilai.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function DaftarNilaiLama({ tugas }: { tugas: Tugas }) {
  const { s } = useKelas();
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-navy-100">
      <div className="max-h-[28rem] overflow-y-auto">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-navy-50 text-navy-700">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Mahasiswa</th>
              <th className="hidden px-4 py-2.5 font-semibold sm:table-cell">NIM</th>
              <th className="px-4 py-2.5 text-right font-semibold">Nilai</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100">
            {mahasiswa.map((m) => {
              const p = dapatkan(s, tugas.id, m.id);
              return (
                <tr key={m.id}>
                  <td className="px-4 py-2">{m.nama}</td>
                  <td className="hidden px-4 py-2 text-navy-500 sm:table-cell">{m.nim}</td>
                  <td className="px-4 py-2 text-right font-semibold tabular-nums">{p.nilai?.skor ?? '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
