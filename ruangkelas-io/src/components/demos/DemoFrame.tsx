'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

/** Pesan singkat yang muncul setelah pengguna melakukan sesuatu di demo. */
export function useToast() {
  const [msg, setMsg] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback((m: string) => {
    setMsg(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 4000);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return { msg, show };
}

export function DemoFrame({
  title,
  status,
  children,
}: {
  title: string;
  status?: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-panel">
      <div className="flex items-center justify-between gap-3 border-b border-navy-100 bg-navy-50 px-4 py-2.5">
        <h4 className="text-[15px] font-semibold text-navy-900">{title}</h4>
        <span className="hidden text-sm text-navy-500 sm:block">Contoh interaktif</span>
      </div>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[3.25rem] items-center border-t border-navy-100 bg-navy-50/70 px-4 py-2 text-sm"
      >
        {status ? (
          <span className="inline-flex items-center gap-2 text-navy-900">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ok text-white">
              <Check className="size-3" aria-hidden />
            </span>
            {status}
          </span>
        ) : (
          <span className="text-navy-500">Hasil dari setiap klik Anda akan muncul di sini.</span>
        )}
      </div>
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-navy-100 bg-navy-50 p-0.5 text-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
            value === o.value ? 'bg-navy-900 text-white' : 'text-navy-700 hover:text-navy-950'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
