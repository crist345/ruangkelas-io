import { ChevronDown } from 'lucide-react';
import { faq, site } from '@/content/site';
import { Container, H2 } from './ui';

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <H2>Pertanyaan yang sering muncul.</H2>
          <p className="mt-4 text-navy-700">
            Belum ketemu jawabannya? Tulis ke{' '}
            <a
              href={`mailto:${site.contact.email}`}
              className="font-semibold text-navy-900 underline decoration-navy-300 underline-offset-4 hover:decoration-navy-900"
            >
              {site.contact.email}
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-navy-100">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-navy-100">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold leading-snug">
                  {f.q}
                  <ChevronDown
                    className="size-5 shrink-0 text-navy-500 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="max-w-2xl pb-6 pr-10 text-navy-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
