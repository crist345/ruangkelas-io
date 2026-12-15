import { Container } from './ui';
import { KelasApp } from './kelas/KelasApp';

/** Kelas contoh. Bagian atasnya menimpa dasar halaman depan, supaya kelas langsung terlihat. */
export function KelasSection() {
  return (
    <section aria-labelledby="judul-kelas" className="relative z-10 -mt-28 pb-4 sm:-mt-32 lg:pb-6">
      <h2 id="judul-kelas" className="sr-only">
        Kelas contoh yang bisa Anda coba
      </h2>
      <Container>
        <div id="kelas">
          <KelasApp />
        </div>
        <p className="mt-5 max-w-2xl text-navy-700">
          Coba semua tombolnya. Yang Anda lakukan sebagai mahasiswa langsung terlihat oleh dosen, dan sebaliknya.
        </p>
      </Container>
    </section>
  );
}
