'use client';

import { useState, type FormEvent } from 'react';
import { ChevronRight, ClipboardList, Plus, X } from 'lucide-react';
import { SAYA, mahasiswa, type Tugas } from '@/content/kelas';
import { Kartu, StatusChip, tombolGelap, tombolTepi, tombolUtama } from './bits';
import { Penilaian } from './Penilaian';
import { TugasMahasiswa } from './TugasMahasiswa';
import { dapatkan, ringkasan, sorot, useKelas } from './store';

export function TugasView() {
  const { s } = useKelas();
  if (s.tugasId) {
    return s.peran === 'dosen' ? <Penilaian /> : <TugasMahasiswa />;
  }
  return s.peran === 'dosen' ? <DaftarDosen /> : <DaftarMahasiswa />;
}

/* ---------- Mahasiswa ---------- */

function BarisMahasiswa({ t }: { t: Tugas }) {
  const k = useKelas();
  const { s } = k;
  const p = dapatkan(s, t.id, SAYA);
  return (
    <li>
      <button
        type="button"
        onClick={() => k.bukaTugas(t.id)}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-navy-50 sm:gap-4 ${
          t.id === 't3' ? sorot(s, 'buka-t3') : ''
        }`}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-900 text-white">
          <ClipboardList className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-navy-950">
            Tugas {t.no}: {t.judul}
          </span>
          <span className="block truncate text-sm text-navy-600">
            {p.status === 'dinilai' ? 'Dikembalikan oleh Bu Ratna' : `Tenggat ${t.tenggat}`}
          </span>
        </span>
        <span className="hidden shrink-0 sm:block">
          <StatusChip status={p.status} skor={p.nilai?.skor} />
        </span>
        <ChevronRight className="size-5 shrink-0 text-navy-400" aria-hidden />
      </button>
      <span className="ml-16 block pb-1 sm:hidden">
        <StatusChip status={p.status} skor={p.nilai?.skor} />
      </span>
    </li>
  );
}

function DaftarMahasiswa() {
  const { s } = useKelas();
  const perlu = s.tugas.filter((t) => dapatkan(s, t.id, SAYA).status === 'belum');
  const menunggu = s.tugas.filter((t) => dapatkan(s, t.id, SAYA).status === 'diserahkan');
  const selesai = s.tugas.filter((t) => dapatkan(s, t.id, SAYA).status === 'dinilai');

  const Bagian = ({ judul, daftar, kosong }: { judul: string; daftar: Tugas[]; kosong?: string }) => (
    <section>
      <h4 className="mb-1 flex items-baseline justify-between border-b border-navy-200 pb-2 font-sans text-[15px] font-semibold">
        {judul}
        <span className="text-sm font-medium text-navy-500">{daftar.length}</span>
      </h4>
      {daftar.length ? (
        <ul className="divide-y divide-navy-100">
          {daftar.map((t) => (
            <BarisMahasiswa key={t.id} t={t} />
          ))}
        </ul>
      ) : (
        <p className="py-4 text-sm text-navy-600">{kosong}</p>
      )}
    </section>
  );

  return (
    <div className="space-y-7 p-4 sm:p-6">
      <Bagian judul="Perlu dikumpulkan" daftar={perlu} kosong="Semua tugas sudah dikumpulkan. Bagus." />
      {menunggu.length > 0 && <Bagian judul="Menunggu dinilai" daftar={menunggu} />}
      <Bagian judul="Sudah dinilai" daftar={selesai} />
    </div>
  );
}

/* ---------- Dosen ---------- */

const pilihanTenggat = ['Jumat, 23.59', 'Senin depan, 23.59', 'Rabu depan, 23.59'];

function FormBuat({ tutup }: { tutup: () => void }) {
  const k = useKelas();
  const [judul, setJudul] = useState('Distribusi normal');
  const [tenggat, setTenggat] = useState(pilihanTenggat[1] ?? '');
  const [galat, setGalat] = useState('');

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) {
      setGalat('Isi judul tugas.');
      return;
    }
    k.buatTugas(judul.trim(), tenggat, 100);
    tutup();
  };

  const kolom = 'mt-1.5 w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-[15px]';

  return (
    <form onSubmit={kirim} noValidate className="rounded-xl border border-sun-300 bg-sun-50 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <h4 className="font-sans text-[15px] font-semibold">Tugas baru</h4>
        <button type="button" onClick={tutup} aria-label="Tutup" className="grid size-8 place-items-center rounded-lg hover:bg-sun-100">
          <X className="size-4" aria-hidden />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="judul-tugas" className="text-sm font-semibold">
            Judul
          </label>
          <input
            id="judul-tugas"
            value={judul}
            onChange={(e) => {
              setJudul(e.target.value);
              setGalat('');
            }}
            aria-invalid={Boolean(galat)}
            aria-describedby={galat ? 'galat-judul' : undefined}
            className={kolom}
          />
          {galat && (
            <p id="galat-judul" className="mt-1 text-sm text-pen">
              {galat}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="tenggat-tugas" className="text-sm font-semibold">
            Tenggat
          </label>
          <select id="tenggat-tugas" value={tenggat} onChange={(e) => setTenggat(e.target.value)} className={kolom}>
            {pilihanTenggat.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rubrik-tugas" className="text-sm font-semibold">
            Penilaian
          </label>
          <select id="rubrik-tugas" className={kolom} defaultValue="rubrik">
            <option value="rubrik">Rubrik 4 kriteria</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" className={tombolGelap}>
          Terbitkan tugas
        </button>
        <button type="button" onClick={tutup} className={tombolTepi}>
          Batal
        </button>
      </div>
    </form>
  );
}

function DaftarDosen() {
  const k = useKelas();
  const { s } = k;
  const [buka, setBuka] = useState(false);

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold">Tugas kelas</h3>
          <p className="text-sm text-navy-600">{mahasiswa.length} mahasiswa di kelas ini.</p>
        </div>
        {!buka && (
          <button type="button" onClick={() => setBuka(true)} className={tombolUtama}>
            <Plus className="size-4" aria-hidden />
            Buat tugas
          </button>
        )}
      </div>

      {buka && <FormBuat tutup={() => setBuka(false)} />}

      <ul className="space-y-3">
        {[...s.tugas].reverse().map((t) => {
          const r = ringkasan(s, t.id);
          const aktif = t.tenggat !== 'Sudah lewat';
          return (
            <li key={t.id}>
              <Kartu>
                <button
                  type="button"
                  onClick={() => k.bukaTugas(t.id)}
                  className="flex w-full flex-col gap-3 rounded-xl p-4 text-left transition-colors hover:bg-navy-50/60 sm:flex-row sm:items-center sm:gap-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy-950">
                      Tugas {t.no}: {t.judul}
                    </span>
                    <span className="block text-sm text-navy-600">
                      {aktif ? `Tenggat ${t.tenggat}` : 'Tenggat sudah lewat'} · {t.poin} poin
                    </span>
                  </span>

                  <span className="sm:w-64">
                    <span
                      className="flex h-2 overflow-hidden rounded-full bg-navy-100"
                      role="img"
                      aria-label={`${r.dinilai} dinilai, ${r.diserahkan} perlu dinilai, ${r.belum} belum mengumpulkan`}
                    >
                      <span className="bg-navy-900" style={{ width: `${(r.dinilai / r.total) * 100}%` }} />
                      <span className="bg-sun-400" style={{ width: `${(r.diserahkan / r.total) * 100}%` }} />
                    </span>
                    <span className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-navy-700">
                      <span>
                        <b className="font-semibold tabular-nums text-navy-950">{r.diserahkan}</b> perlu dinilai
                      </span>
                      <span>
                        <b className="font-semibold tabular-nums text-navy-950">{r.dinilai}</b> dinilai
                      </span>
                      <span>
                        <b className="font-semibold tabular-nums text-navy-950">{r.belum}</b> belum
                      </span>
                    </span>
                  </span>
                  <ChevronRight className="hidden size-5 shrink-0 text-navy-400 sm:block" aria-hidden />
                </button>
              </Kartu>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
