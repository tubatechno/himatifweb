export type KategoriLomba = 'Akademik' | 'Non-Akademik'

export interface LombaItem {
  slug: string
  nama: string
  kategori: KategoriLomba
  ringkasan: string
  juknisSingkat: string[]
  /** Jika ada halaman juknis di website, isi slug untuk link /lomba?kategori=slug */
  kategoriSlug?: string
  /** Ikon emoji representatif */
  ikon: string
}

export const LOMBA_LIST: LombaItem[] = [
  // ── Akademik ──────────────────────────────────────────────
  {
    slug: 'web-development',
    nama: 'Web Development',
    kategori: 'Akademik',
    kategoriSlug: 'web-development',
    ikon: '💻',
    ringkasan: 'Kompetisi merancang dan membangun website bertema "Jelajah Nusantara Digital: Wisata dan Budaya Daerahku" untuk memperkenalkan wisata dan budaya daerah asal secara kreatif, responsif, dan fungsional.',
    juknisSingkat: [
      'Tim beranggotakan 2–3 mahasiswa aktif perguruan tinggi di Indonesia (boleh berbeda institusi), biaya pendaftaran Rp100.000/tim.',
      'Pendaftaran 25 November – 1 Desember 2026; batas deploy & pengumpulan final 1 Desember 2026.',
      'Website wajib responsif, memuat minimal 3 destinasi/unsur budaya, minimal 1 fitur interaktif, dan ter-deploy publik.'
    ]
  },
  {
    slug: 'game-development',
    nama: 'Game Development',
    kategori: 'Akademik',
    kategoriSlug: 'game-development',
    ikon: '🎮',
    ringkasan: 'Kompetisi merancang dan mengembangkan game yang interaktif dengan gameplay kreatif, mekanisme permainan yang solid, serta audio visual menarik.',
    juknisSingkat: [
      'Satu tim terdiri dari 2 hingga 4 mahasiswa aktif perguruan tinggi di Indonesia.',
      'Game dapat dijalankan dan dimainkan dengan stabil pada platform yang ditentukan panitia.',
      'Aset pihak ketiga wajib memiliki lisensi resmi dan dicantumkan secara jelas dalam laporan.'
    ]
  },

  // ── Non-Akademik ──────────────────────────────────────────
  {
    slug: 'futsal',
    nama: 'Futsal Putra',
    kategori: 'Non-Akademik',
    kategoriSlug: 'futsal',
    ikon: '⚽',
    ringkasan: 'Turnamen FTJ Futsal Putra antardaerah Wilayah 7 PERMIKOMNAS yang diikuti 6 tim dengan format sistem gugur langsung di GOR UMPKU.',
    juknisSingkat: [
      'Diikuti 6 tim futsal putra perwakilan daerah Wilayah 7 PERMIKOMNAS (5–12 pemain + 1 official per tim).',
      'Sistem gugur langsung (Running Clock: 2×10 menit di Pendahuluan & Semifinal, 2×12 menit di Final; imbang langsung adu penalti).',
      'Lokasi di GOR UMPKU pukul 14.00–17.30 WIB; wajib siap 10 menit sebelum tanding, toleransi telat maksimal 5 menit (WO).'
    ]
  },
  {
    slug: 'voli',
    nama: 'Voli Putri',
    kategori: 'Non-Akademik',
    kategoriSlug: 'voli',
    ikon: '🏐',
    ringkasan: 'Turnamen Voli Putri SEMNAS HIMATIF × FTJ 2026 yang diikuti 6 tim perwakilan daerah dengan sistem gugur (single elimination) di GOR UMPKU Surakarta.',
    juknisSingkat: [
      'Diikuti 6 tim perwakilan daerah (Daerah 1–6); setiap tim terdiri dari 6 pemain utama dan 5 pemain cadangan.',
      'Sistem gugur (single elimination): babak kualifikasi, semifinal, hingga final.',
      'Pertandingan 2 set (set 1 berakhir pada 15 poin, set 2 bertukar tempat hingga 30 poin); toleransi keterlambatan maksimal 10 menit (WO).'
    ]
  },
  {
    slug: 'badminton',
    nama: 'Badminton',
    kategori: 'Non-Akademik',
    kategoriSlug: 'badminton',
    ikon: '🏸',
    ringkasan: 'Kompetisi bulutangkis kategori Ganda Campuran (1 putra + 1 putri) dengan sistem Rally Point Best of Three Games (21 poin standar BWF).',
    juknisSingkat: [
      'Komposisi tim wajib 2 pemain: 1 pemain putra dan 1 pemain putri (Ganda Campuran).',
      'Sistem skor Rally Point Best of Three Games (21 poin standar BWF; deuce 20–20 selisih 2 poin maksimal 30).',
      'Wajib membawa raket pribadi, memakai sepatu non-marking sole, dan toleransi keterlambatan maksimal 5 menit (WO).'
    ]
  },
  {
    slug: 'mlbb',
    nama: 'Mobile Legends: Bang Bang',
    kategori: 'Non-Akademik',
    kategoriSlug: 'mlbb',
    ikon: '🏆',
    ringkasan: 'Turnamen Mobile Legends: Bang Bang FTJ 2026 untuk mahasiswa/i aktif dengan kuota 16 tim (first come first serve), menggunakan sistem single elimination di 16 besar dan BO3 hingga Grand Final.',
    juknisSingkat: [
      'Kuota 16 tim (first come first serve); 1 tim terdiri dari 5 pemain utama + 1 pemain cadangan (opsional).',
      'Mahasiswa/i aktif (dibuktikan kartu identitas); 1 peserta hanya terdaftar di 1 tim tanpa pergantian anggota.',
      'Babak 16 besar format single elimination; 8 besar, Semi Final, dan Grand Final menggunakan format BO3.'
    ]
  }
]

export const LOMBA_AKADEMIK = LOMBA_LIST.filter(l => l.kategori === 'Akademik')
export const LOMBA_NON_AKADEMIK = LOMBA_LIST.filter(l => l.kategori === 'Non-Akademik')
