import { BeforeAfter } from '@/components/BeforeAfter';
import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { ModeProvider } from '@/components/ModeProvider';
import { Navbar } from '@/components/Navbar';
import { Pricing } from '@/components/Pricing';
import { Roles } from '@/components/Roles';
import { Steps } from '@/components/Steps';

export default function Page() {
  return (
    <ModeProvider>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sun-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-950"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <BeforeAfter />
        <Features />
        <Roles />
        <Steps />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </ModeProvider>
  );
}
