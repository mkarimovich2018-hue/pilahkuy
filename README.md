# PilahYuk (Next.js + Supabase)

Web app panduan pemilahan sampah per benda berdasarkan **PP 81 Tahun 2012 Pasal 17** dan **Permen PU 03/PRT/M/2013 Lampiran II**.

## Fitur Utama
- **Tab Cari**: kotak cari multi-kata + sinonim (`"batere"`, `"HP"`), contoh cepat, 5 wadah interaktif dengan animasi tutup wadah terbuka, serta kartu hasil cara membuang dan catatan kondisi (mis. *kardus utuh* vs *kardus sobek*).
- **Tab Kuis**: 8 soal acak menggunakan algoritma **Fisher-Yates** dari 41 benda beserta skor akhir.
- **Database Supabase**: tabel `waste_bins` (5 wadah) dan `waste_items` (41 benda) lengkap dengan Row Level Security (`SELECT` publik) dan fallback lokal otomatis bila `.env.local` belum diisi.

## Langkah Menghubungkan ke Supabase
1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** di dashboard Supabase, lalu jalankan seluruh isi berkas `supabase/schema.sql`.
3. Salin `.env.example` menjadi `.env.local` dan isi kredensial dari **Project Settings -> API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
4. Jalankan server lokal:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`. Jika kredensial valid, badge di header akan berubah menjadi **Supabase · 41 benda**.
