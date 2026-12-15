'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import {
  SAYA,
  bobotAwal,
  dokumenDari,
  kelas,
  mahasiswa,
  namaDari,
  nilaiUts,
  posAwal,
  seedPengumpulan,
  skorDariLevel,
  tugasAwal,
  type Berkas,
  type Bobot,
  type HasilNilai,
  type Pengumpulan,
  type PengumpulanSemua,
  type Peran,
  type Pos,
  type Tugas,
} from '@/content/kelas';

export type Tab = 'forum' | 'tugas' | 'nilai';
export type Draf = { level: number[]; umpan: string; catatan: Record<string, string> };

export type State = {
  peran: Peran;
  tab: Tab;
  tugasId: string | null;
  mhsId: string;
  langkah: number;
  sorotan: string | null;
  tugas: Tugas[];
  pengumpulan: PengumpulanSemua;
  lampiran: Record<string, Berkas | null>;
  cek: Record<string, 'jalan' | 'selesai'>;
  draf: Record<string, Draf>;
  pos: Pos[];
  bobot: Bobot;
  pesan: string;
  pesanNo: number;
};

export const JUMLAH_LANGKAH = 5;
const BERKAS_CONTOH: Berkas = { nama: 'Laporan Tugas 3 - Alya Putri.pdf', ukuran: '1,2 MB' };

const awal = (): State => ({
  peran: 'mahasiswa',
  tab: 'tugas',
  tugasId: null,
  mhsId: SAYA,
  langkah: 0,
  sorotan: 'buka-t3',
  tugas: tugasAwal,
  pengumpulan: seedPengumpulan(),
  lampiran: {},
  cek: {},
  draf: {},
  pos: posAwal,
  bobot: bobotAwal,
  pesan: '',
  pesanNo: 0,
});

/* ---------- Penghitungan ---------- */

export const kunciDraf = (tugasId: string, mhsId: string) => `${tugasId}:${mhsId}`;

export function dapatkan(s: State, tugasId: string, mhsId: string): Pengumpulan {
  return s.pengumpulan[tugasId]?.[mhsId] ?? { status: 'belum' };
}

export function drafAwal(mhsId: string): Draf {
  const catatan: Record<string, string> = {};
  const m = mahasiswa.find((x) => x.id === mhsId);
  if (m) {
    for (const t of dokumenDari(m).tanda) if (t.komentar) catatan[t.id] = t.komentar;
  }
  const umpan = mhsId === SAYA ? 'Analisis sudah menjawab pertanyaan. Perkuat dengan nilai p dan satu rujukan lagi.' : '';
  return { level: [3, 3, 2, 3], umpan, catatan };
}

export function drafDari(s: State, tugasId: string, mhsId: string): Draf {
  return s.draf[kunciDraf(tugasId, mhsId)] ?? drafAwal(mhsId);
}

export function ringkasan(s: State, tugasId: string) {
  let dinilai = 0;
  let diserahkan = 0;
  let belum = 0;
  for (const m of mahasiswa) {
    const st = dapatkan(s, tugasId, m.id).status;
    if (st === 'dinilai') dinilai++;
    else if (st === 'diserahkan') diserahkan++;
    else belum++;
  }
  return { dinilai, diserahkan, belum, total: mahasiswa.length };
}

export type Komponen = {
  skorTugas: (number | null)[];
  rataTugas: number | null;
  uts: number;
  sementara: number | null;
};

export function komponen(s: State, mhsId: string): Komponen {
  const skorTugas = s.tugas.map((t) => {
    const p = dapatkan(s, t.id, mhsId);
    return p.status === 'dinilai' && p.nilai ? p.nilai.skor : null;
  });
  const ada = skorTugas.filter((x): x is number => x !== null);
  const rataTugas = ada.length ? ada.reduce((a, b) => a + b, 0) / ada.length : null;
  const uts = nilaiUts[mhsId] ?? 0;

  let jumlah = 0;
  let bobot = 0;
  if (rataTugas !== null) {
    jumlah += rataTugas * s.bobot.tugas;
    bobot += s.bobot.tugas;
  }
  jumlah += uts * s.bobot.uts;
  bobot += s.bobot.uts;

  return { skorTugas, rataTugas, uts, sementara: bobot ? jumlah / bobot : null };
}

export const angka = (n: number, desimal = 1) => n.toFixed(desimal).replace('.', ',');

/* ---------- Langkah panduan ---------- */

export const langkahPanduan = [
  {
    judul: 'Mahasiswa membuka daftar tugas',
    petunjuk: 'Anda masuk sebagai Alya. Tugas yang belum dikumpulkan ada di bagian atas. Klik Tugas 3.',
  },
  {
    judul: 'Mahasiswa mengumpulkan tugas',
    petunjuk: 'Pilih berkas, tunggu pemeriksaan kemiripan teks, lalu klik Kumpulkan.',
  },
  {
    judul: 'Dosen menilai dengan rubrik',
    petunjuk: 'Anda sekarang Bu Ratna. Klik bagian yang disorot untuk memberi catatan, atur rubrik, lalu klik Kembalikan nilai.',
  },
  {
    judul: 'Mahasiswa melihat nilai dan catatan',
    petunjuk: 'Kembali ke sisi Alya. Nilai, rubrik, dan catatan dosen muncul di tugas yang sama.',
  },
  {
    judul: 'Nilai masuk buku nilai otomatis',
    petunjuk: 'Buku nilai terhitung sendiri dari bobot. Coba ubah bobotnya atau unduh CSV.',
  },
];

/* ---------- Reducer ---------- */

type Aksi =
  | { t: 'set'; patch: Partial<State> }
  | { t: 'lampir'; tugasId: string; berkas: Berkas | null }
  | { t: 'cek'; tugasId: string; s: 'jalan' | 'selesai' | null }
  | { t: 'kumpul'; tugasId: string; waktu: string; berkas: Berkas }
  | { t: 'batal'; tugasId: string }
  | { t: 'draf'; kunci: string; draf: Draf }
  | { t: 'nilai'; tugasId: string; mhsId: string; hasil: HasilNilai }
  | { t: 'ubahNilai'; tugasId: string; mhsId: string }
  | { t: 'tugasBaru'; tugas: Tugas }
  | { t: 'pos'; pos: Pos }
  | { t: 'bobot'; bobot: Bobot }
  | { t: 'pesan'; pesan: string }
  | { t: 'langkah'; n: number; waktu: string };

function ubahPengumpulan(s: State, tugasId: string, mhsId: string, p: Pengumpulan): State {
  return { ...s, pengumpulan: { ...s.pengumpulan, [tugasId]: { ...s.pengumpulan[tugasId], [mhsId]: p } } };
}

function reduksi(s: State, a: Aksi): State {
  switch (a.t) {
    case 'set':
      return { ...s, ...a.patch };

    case 'lampir': {
      const cek = { ...s.cek };
      if (!a.berkas) delete cek[a.tugasId];
      return { ...s, cek, lampiran: { ...s.lampiran, [a.tugasId]: a.berkas } };
    }

    case 'cek': {
      const cek = { ...s.cek };
      if (a.s) cek[a.tugasId] = a.s;
      else delete cek[a.tugasId];
      return { ...s, cek };
    }

    case 'kumpul': {
      const n = ubahPengumpulan(s, a.tugasId, SAYA, {
        status: 'diserahkan',
        berkas: a.berkas,
        waktu: a.waktu,
        mirip: a.tugasId === 't3' ? 12 : 8,
      });
      return { ...n, lampiran: { ...n.lampiran, [a.tugasId]: null }, cek: omit(n.cek, a.tugasId) };
    }

    case 'batal': {
      const lama = dapatkan(s, a.tugasId, SAYA);
      const n = ubahPengumpulan(s, a.tugasId, SAYA, { status: 'belum' });
      return {
        ...n,
        lampiran: { ...n.lampiran, [a.tugasId]: lama.berkas ?? null },
        cek: lama.berkas ? { ...n.cek, [a.tugasId]: 'selesai' } : n.cek,
      };
    }

    case 'draf':
      return { ...s, draf: { ...s.draf, [a.kunci]: a.draf } };

    case 'nilai': {
      const lama = dapatkan(s, a.tugasId, a.mhsId);
      return ubahPengumpulan(s, a.tugasId, a.mhsId, { ...lama, status: 'dinilai', nilai: a.hasil });
    }

    case 'ubahNilai': {
      const lama = dapatkan(s, a.tugasId, a.mhsId);
      const n = ubahPengumpulan(s, a.tugasId, a.mhsId, { ...lama, status: 'diserahkan', nilai: undefined });
      if (lama.nilai?.level) {
        n.draf = {
          ...n.draf,
          [kunciDraf(a.tugasId, a.mhsId)]: {
            level: lama.nilai.level,
            umpan: lama.nilai.umpan,
            catatan: lama.nilai.catatan ?? {},
          },
        };
      }
      return n;
    }

    case 'tugasBaru': {
      const baris: Record<string, Pengumpulan> = {};
      for (const m of mahasiswa) baris[m.id] = { status: 'belum' };
      return { ...s, tugas: [...s.tugas, a.tugas], pengumpulan: { ...s.pengumpulan, [a.tugas.id]: baris } };
    }

    case 'pos':
      return { ...s, pos: [a.pos, ...s.pos] };

    case 'bobot':
      return { ...s, bobot: a.bobot };

    case 'pesan':
      return { ...s, pesan: a.pesan, pesanNo: s.pesanNo + 1 };

    case 'langkah':
      return terapkanLangkah(s, a.n, a.waktu);
  }
}

function omit<T>(o: Record<string, T>, k: string) {
  const n = { ...o };
  delete n[k];
  return n;
}

function terapkanLangkah(s: State, n: number, waktu: string): State {
  const langkah = Math.min(JUMLAH_LANGKAH - 1, Math.max(0, n));
  let dasar: State = { ...s, langkah, pesan: '' };
  let pesan = '';

  if (langkah === 0) {
    return { ...dasar, peran: 'mahasiswa', tab: 'tugas', tugasId: null, sorotan: 'buka-t3' };
  }

  if (langkah === 1) {
    const st = dapatkan(s, 't3', SAYA).status;
    return {
      ...dasar,
      peran: 'mahasiswa',
      tab: 'tugas',
      tugasId: 't3',
      sorotan: st === 'belum' ? (s.lampiran.t3 ? 'kumpulkan' : 'pilih-berkas') : null,
    };
  }

  if (langkah === 2) {
    if (dapatkan(s, 't3', SAYA).status === 'belum') {
      dasar = ubahPengumpulan(dasar, 't3', SAYA, {
        status: 'diserahkan',
        berkas: s.lampiran.t3 ?? BERKAS_CONTOH,
        waktu,
        mirip: 12,
      });
      dasar = { ...dasar, lampiran: { ...dasar.lampiran, t3: null }, cek: omit(dasar.cek, 't3') };
      pesan = 'Tugas Alya dikumpulkan otomatis supaya bisa Anda nilai.';
    }
    const sudahDinilai = dapatkan(dasar, 't3', SAYA).status === 'dinilai';
    return {
      ...dasar,
      peran: 'dosen',
      tab: 'tugas',
      tugasId: 't3',
      mhsId: SAYA,
      sorotan: sudahDinilai ? null : 'kembalikan',
      ...(pesan ? { pesan, pesanNo: s.pesanNo + 1 } : {}),
    };
  }

  if (langkah === 3) {
    return { ...dasar, peran: 'mahasiswa', tab: 'tugas', tugasId: 't3', sorotan: null };
  }

  return { ...dasar, peran: 'dosen', tab: 'nilai', tugasId: null, sorotan: 'ekspor' };
}

/* ---------- Konteks ---------- */

type Aksi_ = {
  pilihPeran: (p: Peran) => void;
  pilihTab: (t: Tab) => void;
  bukaTugas: (id: string | null) => void;
  pilihMhs: (id: string) => void;
  lampirkan: (tugasId: string, berkas: Berkas) => void;
  hapusLampiran: (tugasId: string) => void;
  kumpulkan: (tugasId: string) => void;
  batalkan: (tugasId: string) => void;
  simpanDraf: (tugasId: string, mhsId: string, d: Draf) => void;
  kembalikan: (tugasId: string, mhsId: string) => void;
  ubahNilai: (tugasId: string, mhsId: string) => void;
  buatTugas: (judul: string, tenggat: string, poin: number) => void;
  umumkan: (isi: string) => void;
  aturBobot: (b: Bobot) => void;
  keLangkah: (n: number) => void;
  tampil: (pesan: string) => void;
};

type Api = Aksi_ & { s: State };

const Ctx = createContext<Api | null>(null);

const jam = () => {
  const d = new Date();
  return `Hari ini ${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
};

export function KelasProvider({ children }: { children: ReactNode }) {
  const [s, kirim] = useReducer(reduksi, undefined, awal);
  const sRef = useRef(s);
  sRef.current = s;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const timerPesan = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const t = timers.current;
    return () => {
      t.forEach(clearTimeout);
      if (timerPesan.current) clearTimeout(timerPesan.current);
    };
  }, []);

  // Pesan hilang sendiri setelah beberapa detik.
  useEffect(() => {
    if (!s.pesan) return;
    if (timerPesan.current) clearTimeout(timerPesan.current);
    timerPesan.current = setTimeout(() => kirim({ t: 'pesan', pesan: '' }), 5000);
  }, [s.pesanNo, s.pesan]);

  const tampil = useCallback((pesan: string) => kirim({ t: 'pesan', pesan }), []);

  const api = useMemo<Aksi_>(() => {
    return {
      pilihPeran: (peran) => kirim({ t: 'set', patch: { peran, sorotan: null } }),
      pilihTab: (tab) => kirim({ t: 'set', patch: { tab, sorotan: null } }),
      bukaTugas: (id) => {
        const st = sRef.current;
        const belumKumpul = id !== null && dapatkan(st, id, SAYA).status === 'belum';
        const dariPanduan = id === 't3' && st.peran === 'mahasiswa' && st.langkah <= 1;
        const pertama =
          id !== null && st.peran === 'dosen'
            ? mahasiswa.find((m) => dapatkan(st, id, m.id).status === 'diserahkan')?.id
            : undefined;
        kirim({
          t: 'set',
          patch: {
            tugasId: id,
            ...(pertama ? { mhsId: pertama } : {}),
            sorotan: dariPanduan && belumKumpul ? (st.lampiran.t3 ? 'kumpulkan' : 'pilih-berkas') : null,
            langkah: dariPanduan ? 1 : st.langkah,
          },
        });
      },
      pilihMhs: (id) => kirim({ t: 'set', patch: { mhsId: id } }),
      lampirkan: (tugasId, berkas) => {
        kirim({ t: 'lampir', tugasId, berkas });
        kirim({ t: 'cek', tugasId, s: 'jalan' });
        kirim({ t: 'set', patch: { sorotan: null } });
        timers.current.push(
          setTimeout(() => {
            kirim({ t: 'cek', tugasId, s: 'selesai' });
            kirim({ t: 'set', patch: { sorotan: 'kumpulkan' } });
          }, 1500),
        );
      },
      hapusLampiran: (tugasId) => {
        kirim({ t: 'lampir', tugasId, berkas: null });
        kirim({ t: 'set', patch: { sorotan: 'pilih-berkas' } });
      },
      kumpulkan: (tugasId) => {
        const berkas = sRef.current.lampiran[tugasId];
        if (!berkas) return;
        kirim({ t: 'kumpul', tugasId, waktu: jam(), berkas });
        kirim({ t: 'set', patch: { sorotan: null } });
        kirim({ t: 'pesan', pesan: 'Tugas dikumpulkan. Bu Ratna menerimanya di daftar tugas masuk.' });
      },
      batalkan: (tugasId) => {
        kirim({ t: 'batal', tugasId });
        kirim({ t: 'set', patch: { sorotan: 'kumpulkan' } });
        kirim({ t: 'pesan', pesan: 'Pengumpulan dibatalkan. Anda bisa mengumpulkan lagi.' });
      },
      simpanDraf: (tugasId, mhsId, d) => kirim({ t: 'draf', kunci: kunciDraf(tugasId, mhsId), draf: d }),
      kembalikan: (tugasId, mhsId) => {
        const st = sRef.current;
        const d = drafDari(st, tugasId, mhsId);
        const skor = skorDariLevel(d.level);
        const aksi: Aksi = {
          t: 'nilai',
          tugasId,
          mhsId,
          hasil: { skor, level: d.level, umpan: d.umpan, catatan: d.catatan },
        };
        const sebelum = komponen(st, mhsId).sementara;
        const sesudah = komponen(reduksi(st, aksi), mhsId).sementara;
        kirim(aksi);
        kirim({ t: 'set', patch: { sorotan: null } });
        const tambahan =
          sebelum !== null && sesudah !== null ? ` Nilai sementara ${angka(sebelum)} menjadi ${angka(sesudah)}.` : '';
        kirim({ t: 'pesan', pesan: `Nilai ${skor} dan catatan dikembalikan ke ${namaDari(mhsId)}.${tambahan}` });
      },
      ubahNilai: (tugasId, mhsId) => {
        kirim({ t: 'ubahNilai', tugasId, mhsId });
        kirim({ t: 'pesan', pesan: 'Nilai ditarik kembali. Anda bisa mengubahnya, lalu mengembalikan lagi.' });
      },
      buatTugas: (judul, tenggat, poin) => {
        const st = sRef.current;
        const no = st.tugas.length + 1;
        const tugas: Tugas = {
          id: `t${no}`,
          no,
          judul,
          ringkas: 'Tugas baru dari Bu Ratna.',
          poin,
          tenggat,
          petunjuk: 'Ikuti petunjuk yang diberikan di kelas, lalu unggah hasilnya sebelum tenggat.',
          lampiran: [],
          dokumen: false,
          rubrik: true,
        };
        kirim({ t: 'tugasBaru', tugas });
        kirim({ t: 'pesan', pesan: `Tugas ${no} terbit. ${mahasiswa.length} mahasiswa mendapat pemberitahuan.` });
      },
      umumkan: (isi) => {
        kirim({
          t: 'pos',
          pos: { id: `p${Date.now()}`, penulis: kelas.dosen, dosen: true, waktu: 'Baru saja', isi, komentar: [] },
        });
        kirim({ t: 'pesan', pesan: 'Pengumuman terkirim ke seluruh kelas.' });
      },
      aturBobot: (b) => kirim({ t: 'bobot', bobot: b }),
      keLangkah: (n) => kirim({ t: 'langkah', n, waktu: jam() }),
      tampil,
    };
  }, [tampil]);

  const nilaiKonteks = useMemo<Api>(() => ({ ...api, s }), [api, s]);

  return <Ctx.Provider value={nilaiKonteks}>{children}</Ctx.Provider>;
}

export function useKelas() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useKelas harus dipakai di dalam KelasProvider');
  return ctx;
}

/** Kelas CSS untuk elemen yang sedang disorot panduan. */
export function sorot(s: State, id: string) {
  return s.sorotan === id ? 'tour-ping' : '';
}
