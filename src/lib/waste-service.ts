import { FALLBACK_WASTE_BINS, FALLBACK_WASTE_ITEMS } from '@/data/fallback-waste';
import { getSupabaseClient } from '@/lib/supabase';
import type { WasteBin, WasteDataset, WasteItem } from '@/types/waste';

export async function loadWasteDataset(): Promise<WasteDataset> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      bins: FALLBACK_WASTE_BINS,
      items: FALLBACK_WASTE_ITEMS,
      source: 'fallback',
      notice:
        'Env Supabase belum diisi (.env.local). Aplikasi berjalan memakai dataset lokal 41 benda.',
    };
  }

  try {
    const [binsResult, itemsResult] = await Promise.all([
      supabase
        .from('waste_bins')
        .select('id, nama, warna_nama, warna_hex, arti_jenis, urutan')
        .order('urutan', { ascending: true }),
      supabase
        .from('waste_items')
        .select('id, nama, bin_id, kata_kunci, cara_membuang, catatan_kondisi, is_quick_example')
        .order('id', { ascending: true }),
    ]);

    if (binsResult.error || itemsResult.error) {
      const msg = binsResult.error?.message || itemsResult.error?.message || 'Unknown error';
      return {
        bins: FALLBACK_WASTE_BINS,
        items: FALLBACK_WASTE_ITEMS,
        source: 'fallback',
        notice: `Gagal mengambil data Supabase (${msg}). Menampilkan dataset lokal 41 benda.`,
      };
    }

    const bins = (binsResult.data ?? []) as WasteBin[];
    const items = (itemsResult.data ?? []) as WasteItem[];

    if (bins.length === 0 || items.length === 0) {
      return {
        bins: FALLBACK_WASTE_BINS,
        items: FALLBACK_WASTE_ITEMS,
        source: 'fallback',
        notice:
          'Tabel Supabase masih kosong. Jalankan supabase/schema.sql di SQL Editor Supabase.',
      };
    }

    return {
      bins,
      items,
      source: 'supabase',
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Koneksi gagal';
    return {
      bins: FALLBACK_WASTE_BINS,
      items: FALLBACK_WASTE_ITEMS,
      source: 'fallback',
      notice: `Tidak dapat menghubungi Supabase (${message}). Menampilkan dataset lokal 41 benda.`,
    };
  }
}
