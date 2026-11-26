-- =============================================================================
-- PilahYuk Database Schema & Seed Data (Supabase / PostgreSQL)
-- Mengacu pada PP 81 Tahun 2012 Pasal 17 & Permen PU 03/PRT/M/2013 Lampiran II
-- =============================================================================

-- 1. Tabel Kategori / Lima Wadah Sampah
create table if not exists public.waste_bins (
  id text primary key, -- 'b3' | 'organik' | 'guna-ulang' | 'daur-ulang' | 'residu'
  nama text not null,
  warna_nama text not null,
  warna_hex text not null,
  arti_jenis text not null,
  urutan smallint not null unique,
  created_at timestamptz not null default now()
);

-- 2. Tabel 41 Benda Sampah
create table if not exists public.waste_items (
  id bigint generated always as identity primary key,
  nama text not null unique,
  bin_id text not null references public.waste_bins(id) on delete restrict,
  kata_kunci text[] not null default '{}',
  cara_membuang text not null,
  catatan_kondisi text,
  is_quick_example boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_waste_items_bin_id on public.waste_items(bin_id);

-- 3. Row Level Security (Publik hanya boleh membaca data referensi)
alter table public.waste_bins enable row level security;
alter table public.waste_items enable row level security;

drop policy if exists "Allow public read waste_bins" on public.waste_bins;
create policy "Allow public read waste_bins"
  on public.waste_bins
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read waste_items" on public.waste_items;
create policy "Allow public read waste_items"
  on public.waste_items
  for select
  to anon, authenticated
  using (true);

-- 4. Seed 5 Wadah (Permen PU 03/PRT/M/2013 Lampiran II)
insert into public.waste_bins (id, nama, warna_nama, warna_hex, arti_jenis, urutan)
values
  ('b3', 'B3', 'Merah', '#DC2626', 'Sampah Bahan Berbahaya dan Beracun: mengandung zat beracun, mudah meledak, atau merusak lingkungan sehingga perlu penanganan khusus.', 1),
  ('organik', 'Organik', 'Hijau', '#16A34A', 'Sampah mudah terurai secara alami oleh mikroorganisme (sisa makanan, daun, bahan hayati) yang cocok diolah menjadi kompos atau pakan maggot.', 2),
  ('guna-ulang', 'Guna ulang', 'Kuning', '#CA8A04', 'Sampah atau barang utuh yang masih layak dipakai kembali secara langsung untuk fungsi yang sama atau fungsi lain tanpa proses peleburan.', 3),
  ('daur-ulang', 'Daur ulang', 'Biru', '#2563EB', 'Sampah bernilai guna yang disetor ke bank sampah atau pengumpul untuk diproses kembali menjadi bahan baku atau produk baru.', 4),
  ('residu', 'Residu', 'Abu-abu', '#4B5563', 'Sampah sisa yang sulit didaur ulang atau dikomposkan secara umum sehingga berakhir di TPA atau pengolahan termal terkontrol.', 5)
on conflict (id) do update set
  nama = excluded.nama,
  warna_nama = excluded.warna_nama,
  warna_hex = excluded.warna_hex,
  arti_jenis = excluded.arti_jenis,
  urutan = excluded.urutan;

-- 5. Seed 41 Benda Sampah (8 B3, 8 Organik, 7 Guna ulang, 9 Daur ulang, 9 Residu)
insert into public.waste_items (nama, bin_id, kata_kunci, cara_membuang, catatan_kondisi, is_quick_example)
values
  -- B3 (Merah) - 8 benda
  ('Baterai bekas', 'b3', array['batere', 'baterai aa', 'baterai aaa', 'aki kecil', 'batu baterai'], 'Tutup kutub baterai dengan selotip, simpan dalam wadah kering tertutup, lalu setor ke dropbox e-waste atau titik pengumpulan B3.', null, true),
  ('Ponsel rusak', 'b3', array['hp', 'handphone', 'smartphone', 'gawai', 'telepon', 'hape'], 'Hapus data pribadi jika masih menyala, jangan dibuang ke tempat sampah biasa, dan serahkan ke pusat servis resmi atau dropbox e-waste.', null, false),
  ('Obat kedaluwarsa', 'b3', array['obat', 'pil', 'sirup', 'kapsul', 'tablet', 'kadaluarsa', 'vitamin'], 'Jangan buang ke kloset atau saluran air. Kembalikan ke apotek atau puskesmas yang menerima pemusnahan obat kedaluwarsa.', null, false),
  ('Lampu neon & LED rusak', 'b3', array['lampu', 'bohlam', 'lampu tl', 'neon', 'lampu hemat energi'], 'Bungkus kembali dengan kardus atau koran tebal agar tidak pecah dan melepaskan merkuri, lalu serahkan ke fasilitas pengumpulan B3.', null, false),
  ('Kemasan cat & pelarut', 'b3', array['cat', 'thinner', 'kaleng cat', 'tiner', 'pernis'], 'Pastikan tutup rapat agar sisa bahan kimia tidak bocor ke tanah/air, lalu serahkan ke pengelola limbah B3 setempat.', null, false),
  ('Kaleng aerosol semprotan', 'b3', array['aerosol', 'semprotan nyamuk', 'baygon', 'parfum kaleng', 'pilox'], 'Jangan ditusuk atau dibakar karena bertekanan tinggi. Habiskan isinya sesuai pemakaian normal lalu kumpulkan di wadah B3.', null, false),
  ('Termometer raksa & alat medis tajam', 'b3', array['termometer', 'jarum', 'suntik', 'alkes', 'pisau cukur medis'], 'Masukkan ke wadah keras bertutup (safety box/botol tebal), beri label B3, dan serahkan ke puskesmas atau klinik terdekat.', null, false),
  ('Charger & kabel rusak', 'b3', array['charger', 'casan', 'kabel', 'adaptor', 'powerbank', 'earphone'], 'Kumpulkan sebagai sampah elektronik (e-waste) di dropbox khusus agar logam berat dan komponennya ditangani aman.', null, false),

  -- Organik (Hijau) - 8 benda
  ('Sisa nasi & lauk', 'organik', array['nasi', 'makanan', 'basi', 'lauk', 'sisa makan'], 'Tiriskan kuah/minyak berlebih, lalu masukkan ke tempat sampah organik, biopori, komposter, atau wadah budidaya maggot.', null, true),
  ('Kulit pisang & kulit buah', 'organik', array['pisang', 'kulit buah', 'jeruk', 'mangga', 'apel', 'semangka'], 'Potong kecil agar lebih cepat terurai, lalu masukkan ke komposter rumah atau wadah sampah organik hijau.', null, false),
  ('Daun kering & ranting', 'organik', array['daun', 'ranting', 'rumput', 'taman', 'sampah kebun'], 'Kumpulkan terpisah dari plastik, cacah bila perlu, dan jadikan bahan cokelat untuk campuran kompos atau mulsa tanaman.', null, false),
  ('Ampas kopi & teh', 'organik', array['kopi', 'teh', 'ampas', 'teh celup tanpa staples'], 'Lepaskan label kertas/staples logam pada kantong teh, lalu taburkan ampas ke pot tanaman atau komposter.', null, false),
  ('Cangkang telur', 'organik', array['telur', 'kulit telur', 'cangkang'], 'Bilas singkat, keringkan, lalu remukkan sebelum dimasukkan ke kompos atau ditabur di media tanam sebagai sumber kalsium.', null, false),
  ('Potongan & sisa sayuran', 'organik', array['sayur', 'kangkung', 'wortel', 'kol', 'sisa dapur', 'bonggol'], 'Kumpulkan di wadah organik dapur tertutup untuk dijadikan kompos atau eco-enzyme (khusus kulit/sisa segar non-minyak).', null, false),
  ('Tulang ikan & ayam', 'organik', array['tulang', 'duri', 'sisa ikan', 'tulang ayam'], 'Pisahkan dari bungkus plastik dan buang ke wadah organik tertutup atau biopori agar tidak mengundang hama.', null, false),
  ('Pembungkus daun pisang', 'organik', array['daun pisang', 'daun jati', 'bungkus lontong', 'pepes'], 'Cabut lidi/tusuk gigi atau karet pengikatnya terlebih dahulu, lalu buang daunnya ke wadah organik hijau.', null, false),

  -- Guna ulang (Kuning) - 7 benda
  ('Kardus utuh', 'guna-ulang', array['kardus', 'dus', 'kotak', 'karton utuh', 'paket'], 'Lipat rapi tanpa merobek dan simpan di tempat kering untuk dipakai ulang saat mengirim paket atau menyimpan barang.', 'Kondisi utuh -> Guna ulang (jika sudah sobek/rusak -> Daur ulang).', true),
  ('Toples kaca bersih', 'guna-ulang', array['toples', 'stoples', 'jar kaca', 'botol selai'], 'Cuci bersih, keringkan, dan gunakan kembali sebagai wadah bumbu, selai, atau penyimpanan bahan kering di dapur.', null, false),
  ('Botol kaca kecap atau sirup utuh', 'guna-ulang', array['botol kaca', 'botol kecap', 'botol sirup', 'botol beling utuh'], 'Bilas sampai bersih dan keringkan; bisa dipakai ulang atau dikembalikan melalui program isi ulang / pengepul botol utuh.', null, false),
  ('Tas belanja kain & totebag', 'guna-ulang', array['tas kain', 'totebag', 'goodie bag', 'tas belanja'], 'Lipat dan simpan di tas atau kendaraan agar selalu siap dipakai berulang kali saat berbelanja.', null, false),
  ('Wadah plastik makanan utuh', 'guna-ulang', array['wadah plastik', 'kotak makan', 'boks es krim', 'thinwall bersih'], 'Cuci dengan sabun hingga tidak berminyak, lalu gunakan ulang untuk menyimpan perkakas kecil atau bahan non-panas.', null, false),
  ('Kantong plastik bersih tidak sobek', 'guna-ulang', array['kresek bersih', 'kantong plastik bersih', 'kantong belanja'], 'Lipat rapi kantong yang masih bersih dan kuat agar bisa dipakai lagi untuk belanja atau pelapis tempat sampah.', null, false),
  ('Kertas HVS satu sisi bersih', 'guna-ulang', array['kertas bekas', 'kertas satu sisi', 'kertas cetak', 'hvs bekas'], 'Kumpulkan kertas yang baru terpakai satu sisi dan manfaatkan sisi kosongnya untuk catatan, coretan, atau cetak draf.', null, false),

  -- Daur ulang (Biru) - 9 benda
  ('Botol air mineral plastik', 'daur-ulang', array['botol plastik', 'aqua', 'air mineral', 'pet', 'botol minum'], 'Kosongkan isi, bilas singkat, remukkan agar hemat ruang, lalu setor ke bank sampah atau wadah biru untuk didaur ulang.', 'Aplikasi menempatkan botol air mineral ke Daur ulang dengan asumsi disetor untuk diolah.', true),
  ('Kaleng minuman & makanan', 'daur-ulang', array['kaleng', 'kaleng soda', 'aluminium', 'kaleng susu', 'kaleng sarden'], 'Bilas sisa minuman/makanan, tiriskan, pipihkan jika aman, dan setor ke bank sampah atau tempat daur ulang logam.', 'Aplikasi menempatkan kaleng minuman ke Daur ulang dengan asumsi disetor untuk diolah.', false),
  ('Koran & majalah bekas', 'daur-ulang', array['koran', 'majalah', 'kertas koran', 'tabloid'], 'Jaga tetap kering dan tidak berminyak, ikat bertumpuk, lalu setorkan ke bank sampah atau pengepul kertas.', null, false),
  ('Kardus sobek', 'daur-ulang', array['kardus', 'kardus sobek', 'karton rusak', 'dus penyok'], 'Pastikan bebas lakban berlebih dan dalam kondisi kering, lipat pipih, lalu setorkan ke bank sampah sebagai bahan bubur kertas.', 'Kondisi sobek -> Daur ulang (jika masih utuh -> Guna ulang).', false),
  ('Pecahan kaca', 'daur-ulang', array['pecahan kaca', 'beling', 'kaca pecah', 'gelas pecah'], 'Bungkus rapat dengan koran tebal atau kardus dan beri tanda "Pecahan Kaca" sebelum diserahkan ke pengumpul daur ulang kaca.', null, false),
  ('Buku tulis & kertas terpakai penuh', 'daur-ulang', array['buku', 'kertas', 'hvs', 'fotokopi', 'kertas penuh'], 'Lepas kawat spiral/klip logam jika ada, simpan dalam keadaan kering, dan setor ke bank sampah kertas.', null, false),
  ('Botol sampo & deterjen plastik', 'daur-ulang', array['botol sampo', 'botol sabun', 'hdpe', 'jeriken', 'botol deterjen'], 'Kosongkan dan bilas agar tidak berbusa, pasang kembali tutupnya, lalu masukkan ke wadah daur ulang biru.', null, false),
  ('Gelas plastik minuman bersih', 'daur-ulang', array['gelas plastik', 'cup plastik', 'gelas boba', 'cup kopi'], 'Buang sisa es/minuman, bilas singkat, lepas tutup/sedotan, lalu kumpulkan gelas plastiknya untuk didaur ulang.', null, false),
  ('Besi & logam ringan bekas', 'daur-ulang', array['besi', 'logam', 'panci bekas', 'tutup botol logam', 'sendok besi'], 'Pisahkan dari bagian plastik atau kayu jika memungkinkan, lalu setor ke bank sampah atau pengepul rongsok logam.', null, false),

  -- Residu (Abu-abu) - 9 benda
  ('Popok sekali pakai', 'residu', array['popok', 'diapers', 'pampers', 'pempers'], 'Buang kotoran padat ke kloset terlebih dahulu, gulung rapat dengan perekatnya, bungkus rapi, lalu buang ke wadah residu abu-abu.', null, true),
  ('Puntung rokok', 'residu', array['rokok', 'puntung', 'abu rokok', 'filter rokok'], 'Pastikan bara api benar-benar padam (celup sedikit air bila perlu) sebelum dibuang ke wadah residu agar tidak memicu kebakaran.', null, false),
  ('Saset multilayer', 'residu', array['saset', 'sachet', 'bungkus kopi', 'kemasan foil', 'bungkus mie'], 'Kosongkan sisa isi hingga kering dan buang ke wadah residu (atau setor ke program daur ulang khusus multilayer bila tersedia).', null, false),
  ('Pembalut wanita', 'residu', array['pembalut', 'softex', 'pembalut bekas'], 'Gulung rapat, bungkus menggunakan kertas atau kantong pembungkus agar higienis, lalu buang ke tempat sampah residu tertutup.', null, false),
  ('Tisu bekas pakai', 'residu', array['tisu', 'tissue', 'lap kertas', 'tisu basah'], 'Tisu yang sudah kotor atau basah tidak dapat didaur ulang menjadi kertas baru; buang langsung ke wadah residu abu-abu.', null, false),
  ('Styrofoam kotor bekas makanan', 'residu', array['styrofoam', 'gabus makanan', 'sterofoam', 'wadah gabus'], 'Bersihkan sisa makanan/kuah agar tidak berbau, lalu buang ke wadah residu karena sulit didaur ulang di fasilitas umum.', null, false),
  ('Struk belanja termal', 'residu', array['struk', 'nota', 'kertas kasir', 'resi atm'], 'Kertas termal berlapis bahan kimia (BPA/BPS) tidak cocok untuk daur ulang kertas maupun kompos; buang ke wadah residu.', null, false),
  ('Masker medis sekali pakai', 'residu', array['masker', 'masker medis', 'kf94', 'kn95'], 'Putuskan tali pengait, lipat bagian dalam ke arah dalam, bungkus tisu/plastik kecil, lalu buang ke wadah residu tertutup.', null, false),
  ('Sedotan & alat makan plastik kotor', 'residu', array['sedotan', 'sendok plastik', 'garpu plastik', 'sumpit sekali pakai kotor'], 'Karena berukuran kecil dan terkontaminasi makanan, buang ke wadah residu agar tidak mencemari tumpukan daur ulang bersih.', null, false)
on conflict (nama) do update set
  bin_id = excluded.bin_id,
  kata_kunci = excluded.kata_kunci,
  cara_membuang = excluded.cara_membuang,
  catatan_kondisi = excluded.catatan_kondisi,
  is_quick_example = excluded.is_quick_example;
