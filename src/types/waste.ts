export type WasteBinId = 'b3' | 'organik' | 'guna-ulang' | 'daur-ulang' | 'residu';

export interface WasteBin {
  id: WasteBinId;
  nama: string;
  warna_nama: string;
  warna_hex: string;
  arti_jenis: string;
  urutan: number;
}

export interface WasteItem {
  id: number;
  nama: string;
  bin_id: WasteBinId;
  kata_kunci: string[];
  cara_membuang: string;
  catatan_kondisi?: string | null;
  is_quick_example: boolean;
}

export type DataSourceMode = 'supabase' | 'fallback';

export interface WasteDataset {
  bins: WasteBin[];
  items: WasteItem[];
  source: DataSourceMode;
  notice?: string;
}
