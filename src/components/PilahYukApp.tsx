'use client';

import React, { useState } from 'react';
import { Database, HelpCircle, Recycle, Search } from 'lucide-react';
import { QuizTab } from '@/components/QuizTab';
import { SearchTab } from '@/components/SearchTab';
import type { WasteDataset } from '@/types/waste';

interface PilahYukAppProps {
  initialDataset: WasteDataset;
}

type ActiveTab = 'cari' | 'kuis';

export function PilahYukApp({ initialDataset }: PilahYukAppProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('cari');
  const { bins, items, source, notice } = initialDataset;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-3.5 py-5 sm:px-6 sm:py-8">
      {/* Header / Judul */}
      <header className="mb-5 rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-sm">
              <Recycle className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                PilahYuk
              </h1>
              <p className="text-xs font-medium text-slate-600 sm:text-sm">
                Ketik satu benda, langsung tahu warna wadah dan cara membuangnya.
              </p>
            </div>
          </div>

          <span
            title={notice || 'Data dimuat langsung dari Supabase'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              source === 'supabase'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {source === 'supabase' ? `Supabase · ${items.length} benda` : `Mode Lokal · ${items.length} benda`}
          </span>
        </div>

        {notice && (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
            {notice}
          </p>
        )}

        {/* Navigasi 2 Tab: Cari & Kuis */}
        <nav
          aria-label="Navigasi tab PilahYuk"
          className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveTab('cari')}
            aria-current={activeTab === 'cari' ? 'page' : undefined}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition ${
              activeTab === 'cari'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Search className="h-4 w-4" />
            Cari
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('kuis')}
            aria-current={activeTab === 'kuis' ? 'page' : undefined}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition ${
              activeTab === 'kuis'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            Kuis (8 Soal)
          </button>
        </nav>
      </header>

      {/* Konten Utama */}
      <main className="flex-1">
        {activeTab === 'cari' ? (
          <SearchTab bins={bins} items={items} />
        ) : (
          <QuizTab bins={bins} items={items} />
        )}
      </main>

      {/* Footer Referensi Regulasi */}
      <footer className="mt-8 border-t border-emerald-100 pt-4 text-center text-xs leading-relaxed text-slate-500">
        <p>
          Mengacu pada <span className="font-semibold text-slate-700">PP 81 Tahun 2012 Pasal 17</span>{' '}
          (pemilahan 5 jenis sampah di sumbernya) &amp;{' '}
          <span className="font-semibold text-slate-700">Permen PU 03/PRT/M/2013 Lampiran II</span>.
        </p>
        <p className="mt-1">
          Penempatan tiap benda merupakan panduan umum PilahYuk · Tech for Good.
        </p>
      </footer>
    </div>
  );
}
