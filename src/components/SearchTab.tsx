'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Info, Search, Sparkles, X } from 'lucide-react';
import { WasteBinIcon } from '@/components/WasteBinIcon';
import { searchWasteItems } from '@/lib/waste-utils';
import type { WasteBin, WasteBinId, WasteItem } from '@/types/waste';

interface SearchTabProps {
  bins: WasteBin[];
  items: WasteItem[];
}

const QUICK_EXAMPLES = ['baterai', 'HP', 'kardus', 'botol plastik', 'kulit pisang', 'popok'];

export function SearchTab({ bins, items }: SearchTabProps) {
  const [query, setQuery] = useState('');
  const [selectedBinId, setSelectedBinId] = useState<WasteBinId | null>(null);
  const [selectedBinItem, setSelectedBinItem] = useState<WasteItem | null>(null);

  const binMap = useMemo(() => {
    const map = new Map<WasteBinId, WasteBin>();
    bins.forEach((b) => map.set(b.id, b));
    return map;
  }, [bins]);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return searchWasteItems(items, trimmedQuery);
  }, [isSearching, items, trimmedQuery]);

  // Tutup wadah terbuka otomatis untuk jenis yang cocok dengan hasil pencarian atau wadah yang sedang dipilih
  const openBinIds = useMemo(() => {
    const open = new Set<WasteBinId>();
    if (isSearching) {
      searchResults.forEach((item) => open.add(item.bin_id));
    } else if (selectedBinId) {
      open.add(selectedBinId);
    }
    return open;
  }, [isSearching, searchResults, selectedBinId]);

  const activeBin = selectedBinId ? binMap.get(selectedBinId) ?? null : null;
  const activeBinItems = useMemo(() => {
    if (!selectedBinId) return [];
    return items.filter((item) => item.bin_id === selectedBinId);
  }, [items, selectedBinId]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim().length > 0) {
      setSelectedBinId(null);
      setSelectedBinItem(null);
    }
  };

  const handleQuickExample = (word: string) => {
    setQuery(word);
    setSelectedBinId(null);
    setSelectedBinItem(null);
  };

  const handleSelectBin = (binId: WasteBinId) => {
    setQuery('');
    if (selectedBinId === binId) {
      setSelectedBinId(null);
      setSelectedBinItem(null);
    } else {
      setSelectedBinId(binId);
      setSelectedBinItem(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. Kotak Cari */}
      <section aria-label="Kotak pencarian benda">
        <label htmlFor="cari-benda" className="mb-2 block text-sm font-semibold text-slate-700">
          Benda apa yang sedang kamu pegang?
        </label>
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-5 w-5 text-emerald-700"
            aria-hidden="true"
          />
          <input
            id="cari-benda"
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Ketik nama benda, mis. baterai, HP, kardus..."
            autoComplete="off"
            className="w-full rounded-2xl border-2 border-emerald-200 bg-white py-3.5 pl-11 pr-11 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Bersihkan pencarian"
              className="absolute right-2.5 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* 2. Contoh Cepat */}
      <section aria-label="Contoh cepat">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span>Contoh cepat (ketuk langsung)</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_EXAMPLES.map((example) => {
            const isActive = query.toLowerCase() === example.toLowerCase();
            return (
              <button
                key={example}
                type="button"
                onClick={() => handleQuickExample(example)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'border-emerald-700 bg-emerald-700 text-white shadow-sm'
                    : 'border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400 hover:bg-emerald-50'
                }`}
              >
                {example}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Lima Wadah */}
      <section aria-label="Lima wadah sampah">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-800">
            Lima Wadah (Permen PU 03/2013)
          </h2>
          <span className="text-xs text-slate-500">
            Ketuk wadah untuk lihat arti & daftar bendanya
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {bins.map((bin, index) => {
            const isOpen = openBinIds.has(bin.id);
            const isSelected = !isSearching && selectedBinId === bin.id;
            const itemCount = items.filter((it) => it.bin_id === bin.id).length;

            return (
              <button
                key={bin.id}
                type="button"
                onClick={() => handleSelectBin(bin.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col items-center rounded-2xl border-2 p-3 text-center transition ${
                  index === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isOpen
                    ? 'bg-white shadow-md ring-2 ring-offset-1'
                    : 'border-slate-200 bg-white/90 hover:border-slate-300 hover:bg-white'
                }`}
                style={{
                  borderColor: isOpen ? bin.warna_hex : undefined,
                  boxShadow: isOpen ? `0 8px 20px -8px ${bin.warna_hex}55` : undefined,
                }}
              >
                <WasteBinIcon
                  colorHex={bin.warna_hex}
                  isOpen={isOpen}
                  className="mb-1.5 h-12 w-11"
                />
                <span className="text-xs font-bold text-slate-900 sm:text-sm">
                  {bin.nama}
                </span>
                <span
                  className="mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold text-white"
                  style={{ backgroundColor: bin.warna_hex }}
                >
                  {bin.warna_nama}
                </span>
                <span className="mt-1 text-[11px] text-slate-500">{itemCount} benda</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Kartu Hasil / Detail Wadah */}
      <section aria-live="polite" aria-label="Hasil pencarian atau detail wadah">
        {isSearching ? (
          searchResults.length > 0 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                <span>
                  Ditemukan {searchResults.length} benda untuk &ldquo;{trimmedQuery}&rdquo;
                </span>
                {searchResults.length > 1 && (
                  <span className="text-emerald-700">
                    Periksa kondisi benda jika ada lebih dari 1 hasil
                  </span>
                )}
              </div>

              {searchResults.map((item) => {
                const bin = binMap.get(item.bin_id);
                if (!bin) return null;

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border-2 bg-white p-4 shadow-sm transition"
                    style={{ borderColor: bin.warna_hex }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{item.nama}</h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Kata kunci: {item.kata_kunci.join(', ')}
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm"
                        style={{ backgroundColor: bin.warna_hex }}
                      >
                        {bin.nama} · Wadah {bin.warna_nama}
                      </span>
                    </div>

                    <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Cara Membuang
                      </span>
                      {item.cara_membuang}
                    </div>

                    {item.catatan_kondisi && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <span>{item.catatan_kondisi}</span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center">
              <p className="text-base font-bold text-slate-800">
                Benda &ldquo;{trimmedQuery}&rdquo; belum ada di daftar
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Coba kata lain yang lebih umum (misalnya &ldquo;plastik&rdquo;, &ldquo;kertas&rdquo;, atau &ldquo;baterai&rdquo;), atau ketuk salah satu dari lima wadah di atas untuk melihat daftar 41 benda.
              </p>
            </div>
          )
        ) : activeBin ? (
          <div
            className="rounded-2xl border-2 bg-white p-4 shadow-sm"
            style={{ borderColor: activeBin.warna_hex }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: activeBin.warna_hex }}
                />
                <h3 className="text-base font-bold text-slate-900">
                  Wadah {activeBin.nama} ({activeBin.warna_nama})
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {activeBinItems.length} benda terdaftar
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {activeBin.arti_jenis}
            </p>

            <div className="mt-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                Pilih benda untuk lihat cara membuang:
              </p>
              <div className="flex flex-wrap gap-2">
                {activeBinItems.map((item) => {
                  const isItemSelected = selectedBinItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedBinItem(item)}
                      className={`rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition sm:text-sm ${
                        isItemSelected
                          ? 'text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                      style={
                        isItemSelected
                          ? { backgroundColor: activeBin.warna_hex, borderColor: activeBin.warna_hex }
                          : undefined
                      }
                    >
                      {item.nama}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedBinItem && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <h4 className="text-sm font-bold text-slate-900">{selectedBinItem.nama}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {selectedBinItem.cara_membuang}
                </p>
                {selectedBinItem.catatan_kondisi && (
                  <p className="mt-2 text-xs font-medium text-amber-800">
                    Catatan: {selectedBinItem.catatan_kondisi}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
            <p className="font-semibold">Cara cepat memakai PilahYuk:</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-emerald-900 sm:text-sm">
              <li>
                Ketik nama benda di kotak cari (bisa pakai kata sehari-hari seperti{' '}
                <span className="font-semibold">&ldquo;batere&rdquo;</span> atau{' '}
                <span className="font-semibold">&ldquo;HP&rdquo;</span>).
              </li>
              <li>
                Atau ketuk salah satu <span className="font-semibold">Contoh cepat</span> maupun{' '}
                <span className="font-semibold">Lima wadah</span> di atas.
              </li>
              <li>
                Tutup wadah akan terbuka otomatis sesuai jenis sampah yang tepat.
              </li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
