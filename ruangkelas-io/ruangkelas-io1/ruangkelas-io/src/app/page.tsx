import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { Fitur } from '@/components/Fitur';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { KelasSection } from '@/components/KelasSection';
import { Langkah } from '@/components/Langkah';
import { Navbar } from '@/components/Navbar';
import { Peran } from '@/components/Peran';
import { KelasProvider } from '@/components/kelas/store';

export default function Page() {
  return (
    <KelasProvider>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sun-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-950"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <KelasSection />
        <Fitur />
        <Peran />
        <Langkah />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </KelasProvider>
  );
}
