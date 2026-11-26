import type { WasteBin, WasteItem } from '@/types/waste';

export const FALLBACK_WASTE_BINS: WasteBin[] = [
  {
    id: 'b3',
    nama: 'B3',
    warna_nama: 'Merah',
    warna_hex: '#DC2626',
    arti_jenis:
      'Sampah Bahan Berbahaya dan Beracun: mengandung zat beracun, mudah meledak, atau merusak lingkungan sehingga perlu penanganan khusus.',
    urutan: 1,
  },
  {
    id: 'organik',
    nama: 'Organik',
    warna_nama: 'Hijau',
    warna_hex: '#16A34A',
    arti_jenis:
      'Sampah mudah terurai secara alami oleh mikroorganisme (sisa makanan, daun, bahan hayati) yang cocok diolah menjadi kompos atau pakan maggot.',
    urutan: 2,
  },
  {
    id: 'guna-ulang',
    nama: 'Guna ulang',
    warna_nama: 'Kuning',
    warna_hex: '#CA8A04',
    arti_jenis:
      'Sampah atau barang utuh yang masih layak dipakai kembali secara langsung untuk fungsi yang sama atau fungsi lain tanpa proses peleburan.',
    urutan: 3,
  },
  {
    id: 'daur-ulang',
    nama: 'Daur ulang',
    warna_nama: 'Biru',
    warna_hex: '#2563EB',
    arti_jenis:
      'Sampah bernilai guna yang disetor ke bank sampah atau pengumpul untuk diproses kembali menjadi bahan baku atau produk baru.',
    urutan: 4,
  },
  {
    id: 'residu',
    nama: 'Residu',
    warna_nama: 'Abu-abu',
    warna_hex: '#4B5563',
    arti_jenis:
      'Sampah sisa yang sulit didaur ulang atau dikomposkan secara umum sehingga berakhir di TPA atau pengolahan termal terkontrol.',
    urutan: 5,
  },
];

export const FALLBACK_WASTE_ITEMS: WasteItem[] = [
  // B3 (Merah) - 8 benda
  {
    id: 1,
    nama: 'Baterai bekas',
    bin_id: 'b3',
    kata_kunci: ['batere', 'baterai aa', 'baterai aaa', 'aki kecil', 'batu baterai'],
    cara_membuang:
      'Tutup kutub baterai dengan selotip, simpan dalam wadah kering tertutup, lalu setor ke dropbox e-waste atau titik pengumpulan B3.',
    catatan_kondisi: null,
    is_quick_example: true,
  },
  {
    id: 2,
    nama: 'Ponsel rusak',
    bin_id: 'b3',
    kata_kunci: ['hp', 'handphone', 'smartphone', 'gawai', 'telepon', 'hape'],
    cara_membuang:
      'Hapus data pribadi jika masih menyala, jangan dibuang ke tempat sampah biasa, dan serahkan ke pusat servis resmi atau dropbox e-waste.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 3,
    nama: 'Obat kedaluwarsa',
    bin_id: 'b3',
    kata_kunci: ['obat', 'pil', 'sirup', 'kapsul', 'tablet', 'kadaluarsa', 'vitamin'],
    cara_membuang:
      'Jangan buang ke kloset atau saluran air. Kembalikan ke apotek atau puskesmas yang menerima pemusnahan obat kedaluwarsa.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 4,
    nama: 'Lampu neon & LED rusak',
    bin_id: 'b3',
    kata_kunci: ['lampu', 'bohlam', 'lampu tl', 'neon', 'lampu hemat energi'],
    cara_membuang:
      'Bungkus kembali dengan kardus atau koran tebal agar tidak pecah dan melepaskan merkuri, lalu serahkan ke fasilitas pengumpulan B3.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 5,
    nama: 'Kemasan cat & pelarut',
    bin_id: 'b3',
    kata_kunci: ['cat', 'thinner', 'kaleng cat', 'tiner', 'pernis'],
    cara_membuang:
      'Pastikan tutup rapat agar sisa bahan kimia tidak bocor ke tanah/air, lalu serahkan ke pengelola limbah B3 setempat.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 6,
    nama: 'Kaleng aerosol semprotan',
    bin_id: 'b3',
    kata_kunci: ['aerosol', 'semprotan nyamuk', 'baygon', 'parfum kaleng', 'pilox'],
    cara_membuang:
      'Jangan ditusuk atau dibakar karena bertekanan tinggi. Habiskan isinya sesuai pemakaian normal lalu kumpulkan di wadah B3.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 7,
    nama: 'Termometer raksa & alat medis tajam',
    bin_id: 'b3',
    kata_kunci: ['termometer', 'jarum', 'suntik', 'alkes', 'pisau cukur medis'],
    cara_membuang:
      'Masukkan ke wadah keras bertutup (safety box/botol tebal), beri label B3, dan serahkan ke puskesmas atau klinik terdekat.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 8,
    nama: 'Charger & kabel rusak',
    bin_id: 'b3',
    kata_kunci: ['charger', 'casan', 'kabel', 'adaptor', 'powerbank', 'earphone'],
    cara_membuang:
      'Kumpulkan sebagai sampah elektronik (e-waste) di dropbox khusus agar logam berat dan komponennya ditangani aman.',
    catatan_kondisi: null,
    is_quick_example: false,
  },

  // Organik (Hijau) - 8 benda
  {
    id: 9,
    nama: 'Sisa nasi & lauk',
    bin_id: 'organik',
    kata_kunci: ['nasi', 'makanan', 'basi', 'lauk', 'sisa makan'],
    cara_membuang:
      'Tiriskan kuah/minyak berlebih, lalu masukkan ke tempat sampah organik, biopori, komposter, atau wadah budidaya maggot.',
    catatan_kondisi: null,
    is_quick_example: true,
  },
  {
    id: 10,
    nama: 'Kulit pisang & kulit buah',
    bin_id: 'organik',
    kata_kunci: ['pisang', 'kulit buah', 'jeruk', 'mangga', 'apel', 'semangka'],
    cara_membuang:
      'Potong kecil agar lebih cepat terurai, lalu masukkan ke komposter rumah atau wadah sampah organik hijau.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 11,
    nama: 'Daun kering & ranting',
    bin_id: 'organik',
    kata_kunci: ['daun', 'ranting', 'rumput', 'taman', 'sampah kebun'],
    cara_membuang:
      'Kumpulkan terpisah dari plastik, cacah bila perlu, dan jadikan bahan cokelat untuk campuran kompos atau mulsa tanaman.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 12,
    nama: 'Ampas kopi & teh',
    bin_id: 'organik',
    kata_kunci: ['kopi', 'teh', 'ampas', 'teh celup tanpa staples'],
    cara_membuang:
      'Lepaskan label kertas/staples logam pada kantong teh, lalu taburkan ampas ke pot tanaman atau komposter.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 13,
    nama: 'Cangkang telur',
    bin_id: 'organik',
    kata_kunci: ['telur', 'kulit telur', 'cangkang'],
    cara_membuang:
      'Bilas singkat, keringkan, lalu remukkan sebelum dimasukkan ke kompos atau ditabur di media tanam sebagai sumber kalsium.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 14,
    nama: 'Potongan & sisa sayuran',
    bin_id: 'organik',
    kata_kunci: ['sayur', 'kangkung', 'wortel', 'kol', 'sisa dapur', 'bonggol'],
    cara_membuang:
      'Kumpulkan di wadah organik dapur tertutup untuk dijadikan kompos atau eco-enzyme (khusus kulit/sisa segar non-minyak).',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 15,
    nama: 'Tulang ikan & ayam',
    bin_id: 'organik',
    kata_kunci: ['tulang', 'duri', 'sisa ikan', 'tulang ayam'],
    cara_membuang:
      'Pisahkan dari bungkus plastik dan buang ke wadah organik tertutup atau biopori agar tidak mengundang hama.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 16,
    nama: 'Pembungkus daun pisang',
    bin_id: 'organik',
    kata_kunci: ['daun pisang', 'daun jati', 'bungkus lontong', 'pepes'],
    cara_membuang:
      'Cabut lidi/tusuk gigi atau karet pengikatnya terlebih dahulu, lalu buang daunnya ke wadah organik hijau.',
    catatan_kondisi: null,
    is_quick_example: false,
  },

  // Guna ulang (Kuning) - 7 benda
  {
    id: 17,
    nama: 'Kardus utuh',
    bin_id: 'guna-ulang',
    kata_kunci: ['kardus', 'dus', 'kotak', 'karton utuh', 'paket'],
    cara_membuang:
      'Lipat rapi tanpa merobek dan simpan di tempat kering untuk dipakai ulang saat mengirim paket atau menyimpan barang.',
    catatan_kondisi: 'Kondisi utuh -> Guna ulang (jika sudah sobek/rusak -> Daur ulang).',
    is_quick_example: true,
  },
  {
    id: 18,
    nama: 'Toples kaca bersih',
    bin_id: 'guna-ulang',
    kata_kunci: ['toples', 'stoples', 'jar kaca', 'botol selai'],
    cara_membuang:
      'Cuci bersih, keringkan, dan gunakan kembali sebagai wadah bumbu, selai, atau penyimpanan bahan kering di dapur.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 19,
    nama: 'Botol kaca kecap atau sirup utuh',
    bin_id: 'guna-ulang',
    kata_kunci: ['botol kaca', 'botol kecap', 'botol sirup', 'botol beling utuh'],
    cara_membuang:
      'Bilas sampai bersih dan keringkan; bisa dipakai ulang atau dikembalikan melalui program isi ulang / pengepul botol utuh.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 20,
    nama: 'Tas belanja kain & totebag',
    bin_id: 'guna-ulang',
    kata_kunci: ['tas kain', 'totebag', 'goodie bag', 'tas belanja'],
    cara_membuang:
      'Lipat dan simpan di tas atau kendaraan agar selalu siap dipakai berulang kali saat berbelanja.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 21,
    nama: 'Wadah plastik makanan utuh',
    bin_id: 'guna-ulang',
    kata_kunci: ['wadah plastik', 'kotak makan', 'boks es krim', 'thinwall bersih'],
    cara_membuang:
      'Cuci dengan sabun hingga tidak berminyak, lalu gunakan ulang untuk menyimpan perkakas kecil atau bahan non-panas.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 22,
    nama: 'Kantong plastik bersih tidak sobek',
    bin_id: 'guna-ulang',
    kata_kunci: ['kresek bersih', 'kantong plastik bersih', 'kantong belanja'],
    cara_membuang:
      'Lipat rapi kantong yang masih bersih dan kuat agar bisa dipakai lagi untuk belanja atau pelapis tempat sampah.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 23,
    nama: 'Kertas HVS satu sisi bersih',
    bin_id: 'guna-ulang',
    kata_kunci: ['kertas bekas', 'kertas satu sisi', 'kertas cetak', 'hvs bekas'],
    cara_membuang:
      'Kumpulkan kertas yang baru terpakai satu sisi dan manfaatkan sisi kosongnya untuk catatan, coretan, atau cetak draf.',
    catatan_kondisi: null,
    is_quick_example: false,
  },

  // Daur ulang (Biru) - 9 benda
  {
    id: 24,
    nama: 'Botol air mineral plastik',
    bin_id: 'daur-ulang',
    kata_kunci: ['botol plastik', 'aqua', 'air mineral', 'pet', 'botol minum'],
    cara_membuang:
      'Kosongkan isi, bilas singkat, remukkan agar hemat ruang, lalu setor ke bank sampah atau wadah biru untuk didaur ulang.',
    catatan_kondisi: 'Aplikasi menempatkan botol air mineral ke Daur ulang dengan asumsi disetor untuk diolah.',
    is_quick_example: true,
  },
  {
    id: 25,
    nama: 'Kaleng minuman & makanan',
    bin_id: 'daur-ulang',
    kata_kunci: ['kaleng', 'kaleng soda', 'aluminium', 'kaleng susu', 'kaleng sarden'],
    cara_membuang:
      'Bilas sisa minuman/makanan, tiriskan, pipihkan jika aman, dan setor ke bank sampah atau tempat daur ulang logam.',
    catatan_kondisi: 'Aplikasi menempatkan kaleng minuman ke Daur ulang dengan asumsi disetor untuk diolah.',
    is_quick_example: false,
  },
  {
    id: 26,
    nama: 'Koran & majalah bekas',
    bin_id: 'daur-ulang',
    kata_kunci: ['koran', 'majalah', 'kertas koran', 'tabloid'],
    cara_membuang:
      'Jaga tetap kering dan tidak berminyak, ikat bertumpuk, lalu setorkan ke bank sampah atau pengepul kertas.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 27,
    nama: 'Kardus sobek',
    bin_id: 'daur-ulang',
    kata_kunci: ['kardus', 'kardus sobek', 'karton rusak', 'dus penyok'],
    cara_membuang:
      'Pastikan bebas lakban berlebih dan dalam kondisi kering, lipat pipih, lalu setorkan ke bank sampah sebagai bahan bubur kertas.',
    catatan_kondisi: 'Kondisi sobek -> Daur ulang (jika masih utuh -> Guna ulang).',
    is_quick_example: false,
  },
  {
    id: 28,
    nama: 'Pecahan kaca',
    bin_id: 'daur-ulang',
    kata_kunci: ['pecahan kaca', 'beling', 'kaca pecah', 'gelas pecah'],
    cara_membuang:
      'Bungkus rapat dengan koran tebal atau kardus dan beri tanda "Pecahan Kaca" sebelum diserahkan ke pengumpul daur ulang kaca.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 29,
    nama: 'Buku tulis & kertas terpakai penuh',
    bin_id: 'daur-ulang',
    kata_kunci: ['buku', 'kertas', 'hvs', 'fotokopi', 'kertas penuh'],
    cara_membuang:
      'Lepas kawat spiral/klip logam jika ada, simpan dalam keadaan kering, dan setor ke bank sampah kertas.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 30,
    nama: 'Botol sampo & deterjen plastik',
    bin_id: 'daur-ulang',
    kata_kunci: ['botol sampo', 'botol sabun', 'hdpe', 'jeriken', 'botol deterjen'],
    cara_membuang:
      'Kosongkan dan bilas agar tidak berbusa, pasang kembali tutupnya, lalu masukkan ke wadah daur ulang biru.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 31,
    nama: 'Gelas plastik minuman bersih',
    bin_id: 'daur-ulang',
    kata_kunci: ['gelas plastik', 'cup plastik', 'gelas boba', 'cup kopi'],
    cara_membuang:
      'Buang sisa es/minuman, bilas singkat, lepas tutup/sedotan, lalu kumpulkan gelas plastiknya untuk didaur ulang.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 32,
    nama: 'Besi & logam ringan bekas',
    bin_id: 'daur-ulang',
    kata_kunci: ['besi', 'logam', 'panci bekas', 'tutup botol logam', 'sendok besi'],
    cara_membuang:
      'Pisahkan dari bagian plastik atau kayu jika memungkinkan, lalu setor ke bank sampah atau pengepul rongsok logam.',
    catatan_kondisi: null,
    is_quick_example: false,
  },

  // Residu (Abu-abu) - 9 benda
  {
    id: 33,
    nama: 'Popok sekali pakai',
    bin_id: 'residu',
    kata_kunci: ['popok', 'diapers', 'pampers', 'pempers'],
    cara_membuang:
      'Buang kotoran padat ke kloset terlebih dahulu, gulung rapat dengan perekatnya, bungkus rapi, lalu buang ke wadah residu abu-abu.',
    catatan_kondisi: null,
    is_quick_example: true,
  },
  {
    id: 34,
    nama: 'Puntung rokok',
    bin_id: 'residu',
    kata_kunci: ['rokok', 'puntung', 'abu rokok', 'filter rokok'],
    cara_membuang:
      'Pastikan bara api benar-benar padam (celup sedikit air bila perlu) sebelum dibuang ke wadah residu agar tidak memicu kebakaran.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 35,
    nama: 'Saset multilayer',
    bin_id: 'residu',
    kata_kunci: ['saset', 'sachet', 'bungkus kopi', 'kemasan foil', 'bungkus mie'],
    cara_membuang:
      'Kosongkan sisa isi hingga kering dan buang ke wadah residu (atau setor ke program daur ulang khusus multilayer bila tersedia).',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 36,
    nama: 'Pembalut wanita',
    bin_id: 'residu',
    kata_kunci: ['pembalut', 'softex', 'pembalut bekas'],
    cara_membuang:
      'Gulung rapat, bungkus menggunakan kertas atau kantong pembungkus agar higienis, lalu buang ke tempat sampah residu tertutup.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 37,
    nama: 'Tisu bekas pakai',
    bin_id: 'residu',
    kata_kunci: ['tisu', 'tissue', 'lap kertas', 'tisu basah'],
    cara_membuang:
      'Tisu yang sudah kotor atau basah tidak dapat didaur ulang menjadi kertas baru; buang langsung ke wadah residu abu-abu.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 38,
    nama: 'Styrofoam kotor bekas makanan',
    bin_id: 'residu',
    kata_kunci: ['styrofoam', 'gabus makanan', 'sterofoam', 'wadah gabus'],
    cara_membuang:
      'Bersihkan sisa makanan/kuah agar tidak berbau, lalu buang ke wadah residu karena sulit didaur ulang di fasilitas umum.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 39,
    nama: 'Struk belanja termal',
    bin_id: 'residu',
    kata_kunci: ['struk', 'nota', 'kertas kasir', 'resi atm'],
    cara_membuang:
      'Kertas termal berlapis bahan kimia (BPA/BPS) tidak cocok untuk daur ulang kertas maupun kompos; buang ke wadah residu.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 40,
    nama: 'Masker medis sekali pakai',
    bin_id: 'residu',
    kata_kunci: ['masker', 'masker medis', 'kf94', 'kn95'],
    cara_membuang:
      'Putuskan tali pengait, lipat bagian dalam ke arah dalam, bungkus tisu/plastik kecil, lalu buang ke wadah residu tertutup.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
  {
    id: 41,
    nama: 'Sedotan & alat makan plastik kotor',
    bin_id: 'residu',
    kata_kunci: ['sedotan', 'sendok plastik', 'garpu plastik', 'sumpit sekali pakai kotor'],
    cara_membuang:
      'Karena berukuran kecil dan terkontaminasi makanan, buang ke wadah residu agar tidak mencemari tumpukan daur ulang bersih.',
    catatan_kondisi: null,
    is_quick_example: false,
  },
];
