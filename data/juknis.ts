import type { Category } from '~/types/registration'

export interface JuknisSection {
  judul: string
  butir: string[]
}

export interface JuknisTable {
  kolom: string[]
  baris: string[][]
}

export interface TorScheduleItem {
  tahapan: string
  tanggal: string
  keterangan: string
}

export interface TorContent {
  judul: string
  penyelenggara: string
  tema: string
  latarBelakang: string[]
  tujuan: string[]
  sasaran: string[]
  bentukKegiatan: string
  jadwal: TorScheduleItem[]
  output: string[]
}

export interface JuknisPasalSubSection {
  judul: string
  butir: string[]
}

export interface JuknisPasal {
  nomor: string
  judul: string
  paragraf?: string[]
  butir?: string[]
  subbagian?: JuknisPasalSubSection[]
  tabel?: JuknisTable
  catatan?: string
}

export interface ReferensiItem {
  kategori: string
  nama: string
  tautan: string
  url?: string
  catatan: string
}

export interface JuknisLampiran {
  judul: string
  pengantar: string
  referensi: ReferensiItem[]
  ideFitur: string[]
  catatan: string[]
}

export interface JuknisContent {
  ringkasan: string
  bagian: JuknisSection[]
  sorotan?: { label: string; nilai: string }[]
  tor?: TorContent
  pasal?: JuknisPasal[]
  lampiran?: JuknisLampiran
}

export const JUKNIS: Record<Category, JuknisContent> = {
  'Web Development': {
    ringkasan: 'Kompetisi merancang dan membangun website bertema "Jelajah Nusantara Digital: Wisata dan Budaya Daerahku" untuk memperkenalkan kekayaan wisata dan budaya daerah asal peserta secara digital.',
    sorotan: [
      { label: 'Tema Lomba', nilai: 'Jelajah Nusantara Digital: Wisata dan Budaya Daerahku' },
      { label: 'Peserta & Tim', nilai: '2–3 Mahasiswa Aktif (boleh lintas institusi)' },
      { label: 'Biaya Pendaftaran', nilai: 'Rp100.000 / tim' },
      { label: 'Tanggal Pendaftaran', nilai: '25 November – 1 Desember 2026' },
      { label: 'Tanggal Kegiatan', nilai: '3–5 Desember 2026' },
      { label: 'Batas Pengumpulan', nilai: '1 Desember 2026, pukul 23.59 WIB' },
      { label: 'Tempat', nilai: 'Universitas Muhammadiyah PKU Surakarta' }
    ],
    bagian: [
      {
        judul: 'Peserta dan Tim',
        butir: [
          'Mahasiswa aktif dari seluruh perguruan tinggi di Indonesia (dibuktikan dengan KTM/kartu pelajar).',
          'Satu tim terdiri dari 2 sampai 3 orang dan boleh berasal dari institusi yang berbeda.',
          'Satu orang hanya boleh tergabung dalam satu tim, dan satu tim hanya mengirim satu karya.'
        ]
      },
      {
        judul: 'Ketentuan Karya',
        butir: [
          'Website memperkenalkan wisata/budaya daerah asal dengan minimal 3 destinasi atau unsur budaya, minimal 1 fitur interaktif, serta halaman referensi/kredit.',
          'Wajib responsif, ter-deploy publik (GitHub Pages, Netlify, Vercel, dll.), dan kode utama dikembangkan pada 25 November–1 Desember 2026.',
          'Penggunaan AI terbatas diperbolehkan asal dicantumkan di README dan peserta mampu menjelaskan kodenya.'
        ]
      },
      {
        judul: 'Penilaian & Hadiah',
        butir: [
          'Rubrik karya: Desain UI/UX (30%), Fungsionalitas (25%), Kreativitas & storytelling (20%), Konten & sumber (15%), Kualitas kode & responsivitas (10%).',
          'Nilai akhir: 70% nilai karya + 30% sesi demo (5 menit) dan tanya jawab (5 menit) bersama 5 dewan juri.',
          'Penghargaan untuk Juara 1, 2, 3 (uang tunai + piala/piagam + sertifikat), penghargaan khusus, serta e-sertifikat untuk seluruh peserta.'
        ]
      }
    ],
    tor: {
      judul: 'Term of Reference (TOR) Lomba Web Development',
      penyelenggara: 'Permikomnas Jawa Tengah — Festival Teknologi Jawa Tengah 2026',
      tema: 'Jelajah Nusantara Digital: Wisata dan Budaya Daerahku',
      latarBelakang: [
        'Festival Teknologi Jawa Tengah merupakan ajang yang diselenggarakan oleh Permikomnas Jawa Tengah untuk mendorong perkembangan teknologi informasi dan komunitas digital di Jawa Tengah. Salah satu rangkaian acaranya adalah Lomba Web Development.',
        'Indonesia memiliki kekayaan wisata dan budaya yang sangat beragam, namun belum seluruhnya terdokumentasi dan terpromosikan secara digital. Melalui lomba ini, peserta diajak memanfaatkan kemampuan pengembangan web untuk memperkenalkan wisata dan budaya daerah asalnya masing-masing, sekaligus mengasah kemampuan desain, pemrograman, dan penyampaian cerita (storytelling) secara digital.'
      ],
      tujuan: [
        'Memberi wadah bagi mahasiswa dan pelajar untuk menunjukkan kemampuan pengembangan web.',
        'Mendorong promosi wisata dan pelestarian budaya daerah melalui media digital.',
        'Melatih kemampuan desain antarmuka, pemrograman, dan penyampaian cerita secara visual.',
        'Memperluas jejaring antar peserta, komunitas, dan praktisi teknologi.',
        'Memeriahkan rangkaian Festival Teknologi Jawa Tengah 2026.'
      ],
      sasaran: [
        'Mahasiswa aktif dari seluruh perguruan tinggi di Indonesia.'
      ],
      bentukKegiatan: 'Lomba dilaksanakan secara online pada tahap pendaftaran, pengerjaan, dan pengumpulan karya. Karya yang sudah ter-deploy dipamerkan pada rangkaian festival 3–5 Desember 2026 di Universitas Muhammadiyah PKU Surakarta, sedangkan penilaian juri, pengumuman pemenang, dan penutupan dilaksanakan pada 5 Desember 2026.',
      jadwal: [
        {
          tahapan: 'Pendaftaran',
          tanggal: '25 November – 1 Desember 2026',
          keterangan: 'Melalui form pendaftaran online; wajib melampirkan link repositori GitHub (tim sudah mulai mengerjakan).'
        },
        {
          tahapan: 'Masa pengerjaan',
          tanggal: '25 November – 1 Desember 2026',
          keterangan: 'Kode utama dikembangkan dalam masa pengerjaan dan dapat dibuktikan melalui riwayat commit.'
        },
        {
          tahapan: 'Batas deploy & pengumpulan final',
          tanggal: '1 Desember 2026, pukul 23.59 WIB',
          keterangan: 'Melalui formulir pengumpulan resmi panitia.'
        },
        {
          tahapan: 'Hari festival & pameran karya',
          tanggal: '3–5 Desember 2026',
          keterangan: 'Karya wajib sudah ter-deploy dan dapat diakses publik (pameran QR code) di Universitas Muhammadiyah PKU Surakarta.'
        },
        {
          tahapan: 'Penilaian juri (demo & tanya jawab)',
          tanggal: '5 Desember 2026',
          keterangan: 'Universitas Muhammadiyah PKU Surakarta (lokasi/ruangan akan diinformasikan panitia).'
        },
        {
          tahapan: 'Pengumuman pemenang & penutupan',
          tanggal: '5 Desember 2026',
          keterangan: 'Universitas Muhammadiyah PKU Surakarta.'
        }
      ],
      output: [
        'Karya website bertema wisata dan budaya daerah yang dapat diakses publik.',
        'Pameran karya peserta melalui QR code pada area festival.',
        'Pemenang lomba yang ditetapkan oleh dewan juri.'
      ]
    },
    pasal: [
      {
        nomor: 'Pasal 1',
        judul: 'Ketentuan Umum',
        butir: [
          'Lomba bersifat berbayar sebesar Rp100.000 per tim.',
          'Peserta berupa tim beranggotakan 2–3 orang, boleh berasal dari institusi yang berbeda.',
          'Satu orang hanya boleh tergabung dalam satu tim, dan satu tim hanya boleh mengirim satu karya.',
          'Peserta wajib berstatus mahasiswa aktif, dibuktikan dengan KTM/kartu pelajar.',
          'Panitia, juri, dan keluarga inti panitia/juri tidak diperbolehkan menjadi peserta.',
          'Peserta yang mendaftar dianggap telah membaca dan menyetujui seluruh isi juknis ini.'
        ]
      },
      {
        nomor: 'Pasal 2',
        judul: 'Tema dan Brief',
        paragraf: [
          'Tema: "Jelajah Nusantara Digital: Wisata dan Budaya Daerahku". Peserta membuat website yang memperkenalkan wisata atau budaya dari daerah asal peserta (kabupaten/kota/provinsi).',
          'Daerah asal ditentukan berdasarkan domisili/asal peserta yang dicantumkan pada formulir pendaftaran. Untuk tim, daerah yang diangkat adalah daerah asal salah satu anggota.'
        ],
        butir: [
          'Bentuk website bebas, misalnya panduan destinasi wisata.',
          'Itinerary perjalanan (1–3 hari).',
          'Pengenalan budaya (tradisi, kuliner, kesenian, bahasa daerah, sejarah).',
          'Atau gabungan dari beberapa bentuk di atas.'
        ]
      },
      {
        nomor: 'Pasal 3',
        judul: 'Pendaftaran',
        butir: [
          'Pendaftaran dibuka pada 25 November – 1 Desember 2026 melalui tautan resmi himatif.tubatechno.web.id.',
          'Data yang diisi: nama tim, nama dan kontak anggota, institusi, daerah asal yang diangkat, unggahan KTM/kartu pelajar seluruh anggota, serta link repositori GitHub yang sudah berisi pekerjaan awal (minimal satu commit). Tim mendaftar setelah mulai mengerjakan karya.',
          'Pembayaran biaya pendaftaran sebesar Rp100.000 ke rekening resmi panitia (informasi rekening menyusul) dan unggah bukti bayar.',
          'Data yang tidak lengkap atau tidak sesuai dapat dibatalkan oleh panitia.',
          'Panitia mengundang peserta terdaftar ke grup komunikasi resmi (WhatsApp/Discord, tautan menyusul).'
        ]
      },
      {
        nomor: 'Pasal 4',
        judul: 'Spesifikasi Karya',
        subbagian: [
          {
            judul: '4.1 Syarat Wajib',
            butir: [
              'Halaman beranda yang memperkenalkan daerah dan tujuan website.',
              'Memuat minimal 3 destinasi wisata atau unsur budaya, masing-masing dengan deskripsi dan gambar.',
              'Memiliki minimal satu fitur interaktif, misalnya peta, filter/pencarian, galeri, kuis budaya, atau penyusun itinerary.',
              'Responsif dan dapat dibuka dengan baik di ponsel maupun komputer.',
              'Memiliki halaman referensi/kredit yang mencantumkan sumber teks, foto, dan aset lainnya.',
              'Website dapat diakses publik melalui hosting (GitHub Pages, Netlify, Vercel, atau sejenisnya).',
              'Bahasa konten: Indonesia dan/atau bahasa daerah dan/atau Inggris.'
            ]
          },
          {
            judul: '4.2 Teknologi',
            butir: [
              'Peserta bebas memilih teknologi (HTML/CSS/JavaScript, framework frontend, maupun full-stack).',
              'Penggunaan library, template UI, dan komponen siap pakai diperbolehkan selama dicantumkan dan bukan menjadi keseluruhan karya.',
              'Penggunaan tools berbasis AI (misalnya untuk bantuan kode atau gambar) diperbolehkan secara terbatas dan wajib dicantumkan pada README. Peserta harus mampu menjelaskan kode yang dikumpulkan saat sesi tanya jawab juri.',
              'Dilarang menggunakan template website jadi yang hanya diganti isi tanpa pengembangan sendiri.'
            ]
          },
          {
            judul: '4.3 Konten dan Hak Cipta',
            butir: [
              'Teks dan foto harus orisinal atau berlisensi yang memperbolehkan penggunaan (misalnya Creative Commons, dengan mencantumkan sumber).',
              'Dilarang menyalin konten dari situs lain tanpa izin.',
              'Dilarang memuat konten yang mengandung SARA, pornografi, kekerasan, ujaran kebencian, atau hal yang melanggar hukum.',
              'Konten budaya harus disajikan dengan hormat dan tidak merendahkan kelompok mana pun.'
            ]
          },
          {
            judul: '4.4 Waktu Pengerjaan',
            butir: [
              'Pengerjaan karya dilakukan pada 25 November – 1 Desember 2026.',
              'Peserta diperbolehkan menyiapkan materi (foto, riset konten, desain awal) sebelum masa pengerjaan, tetapi kode utama harus dikembangkan dalam masa pengerjaan dan dapat dibuktikan melalui riwayat commit pada repositori yang dilampirkan saat pendaftaran.'
            ]
          }
        ]
      },
      {
        nomor: 'Pasal 5',
        judul: 'Pengumpulan Karya',
        paragraf: [
          'Batas akhir pengumpulan final dan deploy adalah 1 Desember 2026 pukul 23.59 WIB melalui formulir pengumpulan resmi panitia (tautan menyusul).'
        ],
        tabel: {
          kolom: ['No', 'Komponen', 'Keterangan'],
          baris: [
            ['1', 'Link website (deploy)', 'Wajib aktif dan dapat diakses publik mulai 3 Desember hingga pengumuman pemenang'],
            ['2', 'Link repositori GitHub', 'Publik, atau privat dengan akses diberikan ke akun panitia (sudah dilampirkan saat pendaftaran; kirim ulang bila ada perubahan)'],
            ['3', 'README', 'Deskripsi karya, teknologi yang digunakan, cara menjalankan, daftar sumber/aset, dan keterangan penggunaan AI'],
            ['4', 'Video demo', 'Durasi 2–3 menit, menampilkan fitur utama (unggah ke YouTube/Drive)'],
            ['5', 'Poster/tangkapan layar karya', 'Untuk keperluan publikasi dan pameran']
          ]
        },
        catatan: 'Keterlambatan pengumpulan dikenakan pengurangan nilai atau dinyatakan gugur sesuai batas toleransi yang ditetapkan panitia.'
      },
      {
        nomor: 'Pasal 6',
        judul: 'Mekanisme Penilaian',
        subbagian: [
          {
            judul: '6.1 Tahapan Penilaian',
            butir: [
              'Seleksi administrasi (3–4 Desember 2026): kelengkapan komponen, kesesuaian dengan syarat wajib, dan website aktif.',
              'Penilaian juri (5 Desember 2026): karya dinilai berdasarkan rubrik, dilanjutkan demo 5 menit dan tanya jawab 5 menit di Universitas Muhammadiyah PKU Surakarta.',
              'Penetapan pemenang (5 Desember 2026): berdasarkan akumulasi nilai karya dan sesi demo/tanya jawab.'
            ]
          },
          {
            judul: '6.3 Sesi Demo & Tanya Jawab',
            butir: [
              'Nilai akhir peserta = 70% nilai karya + 30% nilai presentasi dan tanya jawab (kejelasan penyampaian, pemahaman teknis, dan jawaban atas pertanyaan juri).'
            ]
          },
          {
            judul: '6.4 Ketentuan Juri',
            butir: [
              'Dewan juri terdiri atas 5 orang dari unsur akademisi, praktisi industri, dan komunitas developer.',
              'Juri menilai secara independen; nilai akhir adalah rata-rata nilai seluruh juri.',
              'Jika terdapat nilai yang seri, pemenang ditentukan berdasarkan nilai tertinggi pada kriteria Desain visual dan UI/UX, lalu Fungsionalitas.',
              'Keputusan juri bersifat mutlak dan tidak dapat diganggu gugat.'
            ]
          }
        ],
        tabel: {
          kolom: ['Kriteria (Rubrik 6.2)', 'Bobot', 'Aspek yang Dinilai'],
          baris: [
            ['Desain visual dan UI/UX', '30%', 'Tata letak, tipografi, warna, konsistensi, kemudahan navigasi, aksesibilitas'],
            ['Fungsionalitas dan fitur', '25%', 'Seluruh fitur berjalan, fitur interaktif bermanfaat, tidak ada error'],
            ['Kreativitas dan storytelling', '20%', 'Keunikan ide, cara menyampaikan cerita daerah, daya tarik pengunjung'],
            ['Kualitas konten dan sumber', '15%', 'Kelengkapan, kejelasan, orisinalitas, pencantuman sumber'],
            ['Kualitas kode dan responsivitas', '10%', 'Struktur kode, kerapian repositori, performa, tampilan di berbagai perangkat'],
            ['Total', '100%', 'Skala penilaian tiap aspek 1–100, kemudian dikalikan bobot']
          ]
        }
      },
      {
        nomor: 'Pasal 7',
        judul: 'Penghargaan',
        tabel: {
          kolom: ['Penghargaan', 'Hadiah'],
          baris: [
            ['Juara 1', 'Uang Tunai + piala/piagam + sertifikat'],
            ['Juara 2', 'Uang Tunai + piala/piagam + sertifikat'],
            ['Juara 3', 'Uang Tunai + piala/piagam + sertifikat'],
            ['Seluruh peserta', 'E-sertifikat partisipasi']
          ]
        },
        catatan: 'Penghargaan khusus diberikan agar daerah dengan sedikit referensi tetap memiliki peluang yang setara.'
      },
      {
        nomor: 'Pasal 8',
        judul: 'Pelanggaran dan Diskualifikasi',
        paragraf: ['Tim dapat didiskualifikasi apabila:'],
        butir: [
          'Terbukti melakukan plagiarisme atau menggunakan aset tanpa izin/sumber.',
          'Memberikan data atau identitas yang tidak benar.',
          'Karya mengandung konten SARA, pornografi, atau hal yang melanggar hukum.',
          'Mengumpulkan karya setelah batas toleransi keterlambatan.',
          'Terbukti mengerjakan kode utama di luar masa pengerjaan (berdasarkan riwayat commit).',
          'Tidak dapat menjelaskan karyanya secara wajar saat sesi tanya jawab, sehingga patut diduga bukan hasil karya sendiri.',
          'Bersikap tidak sportif terhadap peserta lain, juri, atau panitia.'
        ]
      },
      {
        nomor: 'Pasal 9',
        judul: 'Hak Kekayaan Intelektual',
        butir: [
          'Hak cipta karya tetap dimiliki peserta.',
          'Peserta memberikan izin kepada panitia dan Permikomnas Jawa Tengah untuk menampilkan, mendokumentasikan, dan mempublikasikan karya (termasuk melalui pameran QR code dan media sosial) tanpa kompensasi, dengan tetap mencantumkan nama peserta.',
          'Peserta bertanggung jawab penuh atas keaslian dan legalitas konten yang digunakan.'
        ]
      },
      {
        nomor: 'Pasal 10',
        judul: 'Pengajuan Keberatan',
        butir: [
          'Keberatan terkait proses administrasi dapat diajukan secara tertulis kepada panitia paling lambat 1x24 jam setelah pengumuman hasil tahap terkait.',
          'Keberatan terhadap nilai juri tidak dapat diajukan, kecuali terdapat dugaan kesalahan rekap nilai.'
        ]
      },
      {
        nomor: 'Pasal 11',
        judul: 'Ketentuan Lain',
        butir: [
          'Hal yang belum diatur dalam juknis ini akan diatur kemudian oleh panitia dan diumumkan melalui kanal resmi.',
          'Panitia berhak mengubah jadwal atau ketentuan dengan pemberitahuan resmi kepada peserta.',
          'Informasi resmi hanya disampaikan melalui kanal komunikasi resmi panitia (website, Instagram, dan grup peserta).'
        ]
      }
    ],
    lampiran: {
      judul: 'Lampiran A. Referensi dan Inspirasi Peserta',
      pengantar: 'Daftar berikut disediakan sebagai inspirasi, bukan untuk ditiru. Peserta dilarang menyalin desain, tata letak, kode, maupun konten dari situs-situs ini (Pasal 4.3 dan Pasal 8). Peserta diharapkan mempelajari ide, struktur, dan pendekatannya, lalu membuat karya orisinal sesuai daerah asal masing-masing.',
      referensi: [
        {
          kategori: 'Wisata & Budaya Indonesia',
          nama: 'Wonderful Indonesia (Kementerian Pariwisata RI)',
          tautan: 'indonesia.travel',
          url: 'https://www.indonesia.travel',
          catatan: 'Struktur navigasi, pembagian kategori destinasi, dan penyajian konten wisata skala nasional.'
        },
        {
          kategori: 'Wisata & Budaya Indonesia',
          nama: 'Visit Jawa Tengah (Provinsi Jawa Tengah)',
          tautan: 'visitjawatengah.jatengprov.go.id',
          url: 'https://visitjawatengah.jatengprov.go.id',
          catatan: 'Contoh situs wisata tingkat provinsi, pengelompokan destinasi dan agenda acara.'
        },
        {
          kategori: 'Wisata & Budaya Indonesia',
          nama: 'Jateng Travel Guide',
          tautan: 'Cari melalui mesin pencari',
          catatan: 'Panduan yang dikelompokkan per kategori: destinasi wisata, kuliner, dan penginapan.'
        },
        {
          kategori: 'Wisata & Budaya Indonesia',
          nama: 'Nusa Budaya',
          tautan: 'nusabudaya.id',
          url: 'https://nusabudaya.id/',
          catatan: 'Perpaduan kecanggihan AI, peta interaktif, dan serunya games untuk mendalami warisan leluhur dari Sabang sampai Merauke.'
        },
        {
          kategori: 'Budaya & Storytelling',
          nama: 'Google Arts & Culture: Wonders of Indonesia',
          tautan: 'artsandculture.google.com/project/wonders-of-indonesia',
          url: 'https://artsandculture.google.com/project/wonders-of-indonesia',
          catatan: 'Cerita budaya yang visual dan interaktif tentang Borobudur, wayang, dan batik, termasuk fitur zoom detail motif.'
        },
        {
          kategori: 'Desain Visual',
          nama: 'Awwwards',
          tautan: 'awwwards.com',
          url: 'https://www.awwwards.com',
          catatan: 'Galeri situs web pemenang penghargaan desain. Gunakan kata kunci "travel" atau "tourism" untuk mencari situs sejenis.'
        },
        {
          kategori: 'Desain Visual',
          nama: 'Armenia Travel',
          tautan: 'awwwards.com/sites/armenia-travel',
          url: 'https://www.awwwards.com/sites/armenia-travel',
          catatan: 'Pemakaian palet warna, tipografi, dan tata letak untuk situs yang mengangkat budaya dan alam suatu daerah.'
        },
        {
          kategori: 'Konsep & Fitur',
          nama: 'Desain Website Dinas Budaya & Pariwisata Kota Malang (Jurnal ITS)',
          tautan: 'ejurnal.its.ac.id/index.php/sains_seni/article/view/39779',
          url: 'https://ejurnal.its.ac.id/index.php/sains_seni/article/view/39779',
          catatan: 'Konsep yang menyenangkan, ramah, dan responsif, dengan fitur tour itinerary dan gaya ilustrasi khas.'
        }
      ],
      ideFitur: [
        'Peta destinasi atau budaya yang interaktif.',
        'Filter dan pencarian berdasarkan kategori (alam, sejarah, kuliner, kesenian).',
        'Penyusun itinerary 1–3 hari.',
        'Galeri dengan fitur zoom untuk melihat detail motif atau kerajinan.',
        'Kuis budaya atau kamus kosakata bahasa daerah.'
      ],
      catatan: [
        'Referensi di atas bersifat contoh dan tidak mengikat. Peserta bebas menggunakan referensi lain.',
        'Penilaian lomba menitikberatkan pada desain yang rapi, fungsi yang berjalan baik, dan cerita yang kuat, bukan pada animasi yang berat.',
        'Tampilan dan fitur situs rujukan dapat berubah sewaktu-waktu. Panitia tidak bertanggung jawab atas perubahan tersebut.'
      ]
    }
  },
  'Game Development': {
    ringkasan: 'Rancang dan kembangkan game yang dapat dimainkan, dengan gameplay dan konsep yang sesuai tema kompetisi.',
    bagian: [
      {
        judul: 'Peserta dan tim',
        butir: [
          'Peserta adalah mahasiswa aktif dari perguruan tinggi mana pun.',
          'Satu tim terdiri dari 2 sampai 4 orang dengan satu ketua tim.',
          'Satu orang hanya boleh terdaftar di satu tim.'
        ]
      },
      {
        judul: 'Ketentuan karya',
        butir: [
          'Game dapat dijalankan oleh juri pada platform yang ditentukan panitia.',
          'Game engine bebas; aset pihak ketiga harus berlisensi dan dicantumkan.',
          'Karya dikerjakan selama masa kompetisi dan belum pernah dilombakan.'
        ]
      },
      {
        judul: 'Penilaian',
        butir: [
          'Gameplay, kreativitas, dan orisinalitas ide.',
          'Visual, audio, dan kesesuaian dengan tema.',
          'Kualitas teknis serta presentasi.'
        ]
      }
    ]
  }
}

export const JUKNIS_NON_AKADEMIK: Record<string, JuknisContent> = {
  mlbb: {
    ringkasan: 'Turnamen Mobile Legends: Bang Bang FTJ 2026 diikuti maksimal 16 tim (first come first serve), dengan komposisi 5 pemain utama dan 1 pemain cadangan (opsional) per tim.',
    sorotan: [
      { label: 'Kuota Peserta', nilai: '16 Tim (First Come First Serve)' },
      { label: 'Komposisi Tim', nilai: '5 Pemain Utama + 1 Cadangan (Opsional)' },
      { label: 'Format Pertandingan', nilai: '16 Besar: Single Elimination · 8 Besar–Final: BO3' },
      { label: 'Tanggal & Tempat', nilai: '3–5 Desember 2026 · UMPKU Surakarta' }
    ],
    bagian: [
      {
        judul: 'Kuota & Komposisi Tim',
        butir: [
          'Perlombaan MLBB terdiri dari 16 tim (full slot 16 tim).',
          'Satu tim terdiri dari 5 pemain utama dan 1 pemain cadangan yang bersifat opsional (maksimal 6 orang).',
          'Pendaftaran bersifat first come first serve; peserta yang mendaftar lebih dulu akan mendapatkan slotnya.'
        ]
      },
      {
        judul: 'Mekanisme Pertandingan',
        butir: [
          '16 Besar: seluruh tim bertanding secara bersamaan dengan format single elimination (total 8 pertandingan; kalah = gugur).',
          '8 Besar: seluruh tim bertanding secara bersamaan dengan format BO3 (menang 2 kali lebih dulu lolos).',
          'Semi Final & Grand Final: menggunakan format BO3; pada babak Semi Final tim bertanding secara bergantian dan ditampilkan di layar.'
        ]
      },
      {
        judul: 'Aturan & Diskualifikasi',
        butir: [
          'Peserta merupakan mahasiswa/i aktif yang dibuktikan dengan kartu identitas; 1 peserta hanya boleh terdaftar dalam 1 tim.',
          'Tidak boleh mengubah anggota tim yang telah terdaftar.',
          'Dilarang menggunakan cheat ataupun aplikasi pihak ketiga; kecurangan atau pelanggaran hukum berakibat diskualifikasi.'
        ]
      }
    ],
    pasal: [
      {
        nomor: 'Bagian 1',
        judul: 'Mekanisme Pertandingan',
        tabel: {
          kolom: ['Babak', 'Format', 'Keterangan'],
          baris: [
            ['16 Besar', 'Single Elimination', 'Seluruh tim bertanding secara bersamaan (total 8 pertandingan). Kalah = gugur.'],
            ['8 Besar', 'Best of 3 (BO3)', 'Seluruh tim masih bertanding secara bersamaan; tim yang menang 2 kali lebih dulu berhak lolos ke babak selanjutnya.'],
            ['Semi Final', 'Best of 3 (BO3)', 'Setiap tim bertanding secara bergantian dan ditampilkan di layar.'],
            ['Grand Final', 'Best of 3 (BO3)', 'Babak penentuan juara menggunakan format BO3.']
          ]
        }
      },
      {
        nomor: 'Bagian 2',
        judul: 'Syarat dan Ketentuan Umum',
        butir: [
          'Peserta merupakan mahasiswa/i aktif yang dibuktikan dengan kartu identitas.',
          'Satu tim terdiri dari 6 orang, yaitu 5 pemain utama dan 1 pemain cadangan yang bersifat opsional.',
          'Satu peserta hanya boleh terdaftar dalam 1 tim.',
          'Tidak boleh mengubah anggota tim yang telah terdaftar.',
          'Peserta yang tidak memenuhi ketentuan dianggap gugur.',
          'Pendaftaran bersifat first come first serve; peserta yang mendaftar lebih dulu akan mendapatkan slotnya.',
          'Full slot berisi 16 tim.',
          'Format pengundian grup ditentukan oleh pihak penyelenggara.',
          'Dilarang menggunakan cheat ataupun aplikasi pihak ketiga yang dapat mengganggu jalannya pertandingan.'
        ],
        catatan: 'Panitia berhak mendiskualifikasi tim yang terbukti melakukan kecurangan dalam bentuk apa pun atau pelanggaran hukum dalam ajang yang dilombakan ataupun dalam proses perlombaan.'
      }
    ]
  },
  badminton: {
    ringkasan: 'Peraturan Pertandingan Badminton Ganda Campuran FTJ 2026 menggunakan sistem Rally Point Best of Three Games (21 poin standar BWF), dengan komposisi tim 1 pemain putra dan 1 pemain putri.',
    sorotan: [
      { label: 'Kategori Nomor', nilai: 'Ganda Campuran (Mixed Doubles)' },
      { label: 'Komposisi Tim', nilai: '2 Pemain (1 Putra + 1 Putri)' },
      { label: 'Sistem Skor', nilai: 'Best of Three Games (21 Poin BWF)' },
      { label: 'Toleransi Hadir', nilai: 'Maksimal 5 Menit (Walk Out)' }
    ],
    bagian: [
      {
        judul: 'Komposisi & Perlengkapan',
        butir: [
          'Setiap tim wajib terdiri dari 2 orang pemain, yaitu 1 pemain putra dan 1 pemain putri.',
          'Peserta wajib membawa raket pribadi dan memakai sepatu olahraga (non-marking sole) yang sesuai untuk lapangan badminton.',
          'Peserta disarankan menggunakan jersey olahraga yang serasi atau seragam untuk memudahkan identifikasi di lapangan.'
        ]
      },
      {
        judul: 'Skor & Keterlambatan',
        butir: [
          'Sistem skor Rally Point menggunakan format Best of Three Games (21 poin standar BWF).',
          'Jika terjadi skor 20–20, pemenang ditentukan lewat selisih 2 poin (hingga maksimal poin 30).',
          'Toleransi keterlambatan kehadiran di lapangan maksimal 5 menit dari jadwal; jika melewati batas, tim dinyatakan kalah (Walk Out).'
        ]
      },
      {
        judul: 'Servis & Fair Play',
        butir: [
          'Servis awal pada skor 0–0 ditentukan wasit lewat undian dan dilakukan dari kotak servis kanan secara diagonal.',
          'Kotak servis mengikuti skor pelaku servis: poin genap/0 di kanan, poin ganjil di kiri.',
          'Dilarang keras melakukan provokasi verbal maupun non-verbal, mengejek, atau memicu kegaduhan (pelanggaran berat berujung diskualifikasi).'
        ]
      }
    ],
    pasal: [
      {
        nomor: 'Bagian 1',
        judul: 'Kotak Servis',
        paragraf: [
          'Karena bermain dengan dua orang, saat melakukan servis pemain harus berada di kotak yang tepat dengan ketentuan sebagai berikut:'
        ],
        butir: [
          'Apabila pihak A telah mendapatkan poin genap atau belum mendapatkan poin sama sekali, maka mereka harus melakukan servis di kotak sebelah kanan.',
          'Apabila pihak A telah mendapatkan poin ganjil, maka mereka harus melakukan servis di kotak sebelah kiri.',
          'Pemain dari pihak B yang melakukan servis terakhir harus berada di dalam kotak servis di mana ia melakukannya terakhir kali, begitu pun sebaliknya.',
          'Pemain dari pihak B yang berdiri secara diagonal dari pemain pihak A yang akan melakukan servis harus menerima servis tersebut.',
          'Para pemain dilarang berpindah dari kotak servis masing-masing hingga mencetak angka saat melakukan servis.',
          'Giliran dan kotak servis disesuaikan dengan skor pihak yang melakukan servis.'
        ]
      },
      {
        nomor: 'Bagian 2',
        judul: 'Urutan Permainan dan Posisi Lapangan',
        paragraf: [
          'Dalam suatu rally, jika servis telah dikembalikan, maka shuttlecock dapat dipukul oleh salah satu pemain dari pihak A atau B secara bergantian dari posisi mana pun hingga shuttlecock berhenti dimainkan karena menyentuh lapangan.'
        ]
      },
      {
        nomor: 'Bagian 3',
        judul: 'Skor dan Giliran Servis',
        butir: [
          'Perhitungan angka dan giliran servis ditentukan dari pihak yang memenangkan rally.',
          'Jika pihak A menang, maka mereka mendapatkan satu poin dan servis akan dilakukan oleh pihak A dari kotak servis lainnya.',
          'Jika pihak B yang menang rally, maka mereka akan mendapatkan satu angka dan servis akan dilakukan oleh pihak B sesuai aturan kotak servis yang sudah dijelaskan sebelumnya.',
          'Sistem Skor (Rally Point): Menggunakan format Best of Three Games (21 poin standar BWF). Jika terjadi skor 20–20, pemenang ditentukan lewat selisih 2 poin (hingga maksimal poin 30).',
          'Toleransi keterlambatan kehadiran di lapangan adalah maksimal 5 menit dari jadwal pertandingan yang ditentukan. Jika melewati batas, tim dinyatakan kalah (Walk Out).'
        ]
      },
      {
        nomor: 'Bagian 4',
        judul: 'Urutan Melakukan Servis',
        paragraf: [
          'Hak melakukan servis antar pihak harus diberikan secara berurutan sebagai berikut:'
        ],
        butir: [
          'Pelaku servis awal yang memulai permainan (dilakukan dari kotak servis kanan) → pasangan pihak B awal → pasangan pihak A awal → penerima pihak B awal → pelaku pihak A → seterusnya.'
        ]
      },
      {
        nomor: 'Bagian 5',
        judul: 'Aturan Servis Badminton Ganda',
        butir: [
          'Pemain dari pihak mana pun tidak diperbolehkan menerima servis selain gilirannya.',
          'Pemain dari pihak mana pun tidak diperkenankan menerima dua servis berturut-turut dalam permainan yang sama.',
          'Salah satu pemain dari pihak yang memenangkan rally akan melakukan servis pertama untuk permainan selanjutnya dan salah satu pemain dari pihak yang kalah akan menerima servis tersebut.',
          'Servis pertama saat skor masih 0–0 selalu dilakukan dari kotak servis kanan.',
          'Pemain yang melakukan servis saat skor masih 0–0 ditentukan oleh wasit melalui undian yang dilakukan keduanya.',
          'Servis harus melambung secara diagonal dari kanan-kiri dan kiri-kanan.',
          'Pemain yang dapat menerima servis adalah mereka yang berdiri secara diagonal dari pelaku servis. Jika diterima oleh pemain lain, maka akan terkena pelanggaran dan poin akan diberikan kepada pihak yang melakukan servis.',
          'Jika shuttlecock jatuh di kotak dalam lapangan atau kotak tepi sebelum garis samping, maka pihak A mendapatkan poin.',
          'Shuttlecock dinyatakan out jika tidak mencapai kotak dalam, jatuh di kotak belakang, melewati garis samping, atau melewati garis belakang. Jika terjadi, maka angka akan diberikan kepada lawan dan servis akan dilakukan oleh lawan.',
          'Apabila skor pertandingan seri, maka pertandingan akan diulang dengan skor 10 poin saja.'
        ]
      },
      {
        nomor: 'Bagian 6',
        judul: 'Komposisi Tim dan Persyaratan Peserta',
        butir: [
          'Komposisi Pemain: Setiap tim wajib terdiri dari 2 (dua) orang pemain, yaitu 1 (satu) orang pemain putra dan 1 (satu) orang pemain putri.',
          'Perlengkapan: Peserta diwajibkan membawa raket pribadi dan menggunakan sepatu olahraga (non-marking sole) yang sesuai untuk lapangan badminton.',
          'Pakaian: Peserta disarankan menggunakan jersey olahraga yang serasi atau seragam guna memudahkan identifikasi di lapangan.',
          'Aturan Fair Play: Peserta dilarang keras melakukan provokasi verbal maupun non-verbal, mengejek, atau memicu kegaduhan. Pelanggaran berat dapat berujung pada diskualifikasi langsung.'
        ]
      }
    ]
  },
  voli: {
    ringkasan: 'Lomba Voli Putri SEMNAS HIMATIF × Festival Teknologi Jawa Tengah (FTJ) 2026 diikuti oleh 6 tim perwakilan daerah dengan sistem gugur (single elimination) di GOR UMPKU Surakarta.',
    sorotan: [
      { label: 'Kategori Lomba', nilai: 'Voli Putri (6 Tim Perwakilan Daerah)' },
      { label: 'Komposisi Tim', nilai: '6 Pemain Utama + 5 Cadangan' },
      { label: 'Sistem Pertandingan', nilai: 'Sistem Gugur (2 Set / 30 Poin)' },
      { label: 'Tempat & Toleransi', nilai: 'GOR UMPKU Surakarta · Telat Maks. 10 Menit (WO)' }
    ],
    bagian: [
      {
        judul: 'Ketentuan Peserta',
        butir: [
          'Lomba diikuti 6 tim perwakilan daerah (Daerah 1–6) pada kategori Voli Putri.',
          'Setiap tim terdiri atas 6 orang pemain utama dan 5 orang pemain cadangan.',
          'Tim wajib melakukan konfirmasi kehadiran dan mengikuti arahan panitia sebelum bertanding.'
        ]
      },
      {
        judul: 'Sistem & Bagan Gugur',
        butir: [
          'Menggunakan sistem gugur (single elimination/knockout): tim pemenang melaju, tim kalah gugur.',
          'Kualifikasi: Pertandingan 1 (Daerah 1 vs Daerah 2) dan Pertandingan 2 (Daerah 4 vs Daerah 5).',
          'Semifinal: Pemenang Pertandingan 1 vs Daerah 3, dan Pemenang Pertandingan 2 vs Daerah 6; pemenang semifinal bertemu di Final.'
        ]
      },
      {
        judul: 'Aturan Set & Tata Tertib',
        butir: [
          'Setiap pertandingan terdiri atas 2 set: set pertama berakhir di poin 15, set kedua bertukar tempat dengan akumulasi poin hingga 30 poin.',
          'Toleransi keterlambatan maksimal 10 menit dari jadwal; melewati batas dapat dinyatakan kalah/WO.',
          'Keputusan wasit dan/atau panitia bersifat mengikat; protes disampaikan oleh perwakilan tim dengan sopan.'
        ]
      }
    ],
    pasal: [
      {
        nomor: 'Bagian A–C',
        judul: 'Nama Kegiatan, Waktu, dan Tempat',
        butir: [
          'Nama Kegiatan: SEMNAS HIMATIF × Festival Teknologi Jawa Tengah (FTJ) 2026 — Tema: “Beyond Code: Empowering Digital Talents”.',
          'Kategori Lomba: Voli Putri.',
          'Tempat Pelaksanaan: GOR UMPKU Surakarta.',
          'Waktu Pelaksanaan: Mengacu pada jadwal kegiatan FTJ 2026 (3–5 Desember 2026; rincian jam tiap pertandingan ditetapkan panitia).'
        ]
      },
      {
        nomor: 'Bagian D',
        judul: 'Ketentuan Peserta',
        butir: [
          'Lomba diikuti oleh 6 (enam) tim perwakilan daerah, yaitu Daerah 1, Daerah 2, Daerah 3, Daerah 4, Daerah 5, dan Daerah 6 sesuai bagan pertandingan.',
          'Peserta mengikuti kategori Voli Putri.',
          'Setiap tim terdiri atas 6 orang pemain dan 5 (lima) orang pemain cadangan.',
          'Setiap tim wajib melakukan konfirmasi kehadiran dan mengikuti arahan panitia sebelum pertandingan dimulai.',
          'Peserta wajib menjaga ketertiban, keselamatan, dan sportivitas selama kegiatan berlangsung.'
        ]
      },
      {
        nomor: 'Bagian E',
        judul: 'Sistem dan Bagan Pertandingan',
        butir: [
          'Sistem pertandingan menggunakan sistem gugur (single elimination/knockout). Tim yang menang melaju ke babak berikutnya, sedangkan tim yang kalah dinyatakan gugur.',
          'Urutan dan waktu pertandingan mengikuti jadwal resmi yang diumumkan panitia.'
        ],
        tabel: {
          kolom: ['Babak', 'Pertandingan', 'Keterangan'],
          baris: [
            ['Kualifikasi', 'Pertandingan 1: Daerah 1 vs Daerah 2', 'Pemenang lolos ke Semifinal 1'],
            ['Kualifikasi', 'Pertandingan 2: Daerah 4 vs Daerah 5', 'Pemenang lolos ke Semifinal 2'],
            ['Semifinal', 'Pemenang Pertandingan 1 vs Daerah 3', 'Pemenang lolos ke Final'],
            ['Semifinal', 'Pemenang Pertandingan 2 vs Daerah 6', 'Pemenang lolos ke Final'],
            ['Final', 'Pemenang Semifinal 1 vs Pemenang Semifinal 2', 'Penentuan Juara Pertama (ketentuan perebutan juara 3 ditetapkan panitia jika ada)']
          ]
        }
      },
      {
        nomor: 'Bagian F & G',
        judul: 'Peraturan Pertandingan & Kriteria Kemenangan',
        butir: [
          'Setiap pertandingan terdiri atas 2 (dua) set.',
          'Set pertama berakhir ketika salah satu tim mencapai 15 poin.',
          'Pada set kedua, kedua tim bertukar tempat dan poin yang diperoleh pada set pertama tetap diperhitungkan; tim pemenang adalah tim yang pertama kali mengumpulkan 30 poin (mekanisme final set dikonfirmasi panitia saat technical meeting/pelaksanaan).',
          'Toleransi keterlambatan maksimal 10 (sepuluh) menit. Tim yang melewati batas keterlambatan dapat dinyatakan kalah/WO berdasarkan keputusan panitia.',
          'Tim wajib hadir di lokasi pertandingan sesuai jadwal dan siap bertanding saat dipanggil panitia.',
          'Peserta dilarang melakukan tindakan yang mengganggu jalannya pertandingan, bersikap tidak sportif, atau memicu keributan.',
          'Keputusan wasit dan/atau panitia terkait jalannya pertandingan bersifat mengikat.'
        ]
      },
      {
        nomor: 'Bagian H & I',
        judul: 'Tata Tertib Peserta & Penutup',
        butir: [
          'Peserta wajib menjaga nama baik tim, daerah/perwakilan, institusi, dan penyelenggara.',
          'Peserta wajib mengikuti instruksi panitia dan menjaga kebersihan area pertandingan.',
          'Peserta diharapkan melakukan pemanasan sebelum bertanding dan menggunakan perlengkapan yang aman.',
          'Segala bentuk protes disampaikan oleh perwakilan tim kepada panitia dengan sopan dan tidak menghambat jalannya pertandingan.'
        ],
        catatan: 'Hal-hal yang belum tercantum dalam juknis ini akan disampaikan dan diputuskan oleh panitia dengan tetap mengedepankan ketertiban, keadilan, dan sportivitas.'
      }
    ]
  },
  futsal: {
    ringkasan: 'Turnamen FTJ Futsal Putra antardaerah Wilayah 7 PERMIKOMNAS diikuti oleh 6 tim perwakilan daerah di GOR UMPKU pukul 14.00–17.30 WIB menggunakan format sistem gugur langsung (5 pertandingan utama).',
    sorotan: [
      { label: 'Peserta', nilai: '6 Tim Putra Perwakilan Daerah (Wilayah 7)' },
      { label: 'Komposisi Tim', nilai: '5–12 Pemain + 1 Official' },
      { label: 'Sistem & Waktu', nilai: 'Sistem Gugur · 14.00–17.30 WIB' },
      { label: 'Lokasi & Toleransi', nilai: 'GOR UMPKU · Telat Maks. 5 Menit (WO)' }
    ],
    bagian: [
      {
        judul: 'Ketentuan Peserta & Tim',
        butir: [
          'Diikuti 6 tim futsal putra perwakilan daerah Wilayah 7 PERMIKOMNAS; setiap tim mendaftarkan 5–12 pemain dan 1 official.',
          'Pertandingan dimainkan 5 pemain di lapangan (termasuk kiper); laga tidak dapat dimulai/dilanjutkan jika pemain kurang dari 3 orang.',
          'Setiap tim wajib menyiapkan 2 pilihan warna jersey atau rompi pembeda jika terjadi kesamaan warna seragam.'
        ]
      },
      {
        judul: 'Sistem, Bagan & Durasi',
        butir: [
          'Sistem gugur langsung (single elimination): 2 laga Pendahuluan, 2 laga Semifinal (2 tim mendapat slot Bye via undian terbuka saat TM), dan 1 laga Final.',
          'Menggunakan Running Clock: 2 × 10 menit (istirahat 2 menit) di Pendahuluan & Semifinal, serta 2 × 12 menit (istirahat 3 menit) di Final.',
          'Jika skor imbang di waktu normal, tidak ada Extra Time dan langsung dilanjutkan adu penalti (5 penendang utama, lalu 1 lawan 1).'
        ]
      },
      {
        judul: 'Kedisiplinan & Ketentuan WO',
        butir: [
          'Tim wajib siap di area pertandingan minimal 10 menit sebelum jadwal tanding; pemanasan dilakukan di luar slot waktu tanding.',
          'Toleransi keterlambatan maksimal 5 menit; melebihi batas toleransi dinyatakan kalah WO.',
          'Pemain yang mendapat Kartu Merah dilarang melanjutkan pertandingan tersebut; protes teknis hanya disampaikan Kapten Tim kepada wasit.'
        ]
      }
    ],
    pasal: [
      {
        nomor: 'Bagian 1',
        judul: 'Informasi Umum & Bagan Pertandingan',
        paragraf: [
          'Kegiatan FTJ Futsal Putra Wilayah 7 PERMIKOMNAS dilaksanakan di GOR UMPKU pukul 14.00–17.30 WIB dengan format sistem gugur langsung (total 5 pertandingan utama).'
        ],
        butir: [
          'Babak Pendahuluan — Pertandingan 1: Tim A vs Tim B; Pertandingan 2: Tim C vs Tim D.',
          'Babak Semifinal — Semifinal 1: Pemenang P1 vs Tim E (Bye); Semifinal 2: Pemenang P2 vs Tim F (Bye).',
          'Babak Final — Pemenang Semifinal 1 vs Pemenang Semifinal 2 (Perebutan Juara 1).'
        ]
      },
      {
        nomor: 'Bagian 2',
        judul: 'Rundown Acara Pertandingan (14.00–17.10 WIB)',
        tabel: {
          kolom: ['Waktu', 'Durasi', 'Agenda / Pertandingan', 'Keterangan'],
          baris: [
            ['14.00 – 14.25', '25 menit', 'Pertandingan 1 (Pendahuluan)', 'Tim A vs Tim B'],
            ['14.25 – 14.50', '25 menit', 'Pertandingan 2 (Pendahuluan)', 'Tim C vs Tim D'],
            ['14.50 – 15.00', '10 menit', 'Buffer & Persiapan ISHO', 'Rekap skor & kualifikasi awal'],
            ['15.00 – 15.30', '30 menit', 'ISHO', 'Istirahat, Sholat, Persiapan Semifinal'],
            ['15.30 – 15.55', '25 menit', 'Pertandingan 3 (Semifinal 1)', 'Pemenang P1 vs Tim E (Bye)'],
            ['15.55 – 16.20', '25 menit', 'Pertandingan 4 (Semifinal 2)', 'Pemenang P2 vs Tim F (Bye)'],
            ['16.20 – 16.25', '5 menit', 'Persiapan Final', 'Verifikasi tim & pengisian lapangan'],
            ['16.25 – 16.55', '30 menit', 'Pertandingan 5 (Final)', 'Pemenang SF1 vs Pemenang SF2'],
            ['16.55 – 17.10', '15 menit', 'Pengumuman Juara & Seremonial', 'Penyerahan trofi & foto bersama']
          ]
        }
      },
      {
        nomor: 'Bagian 3',
        judul: 'Format Durasi Pertandingan',
        tabel: {
          kolom: ['Babak', 'Waktu Bermain', 'Istirahat', 'Total Slot Waktu'],
          baris: [
            ['Babak Pendahuluan', '2 × 10 menit', '2 menit', '25 menit'],
            ['Semifinal', '2 × 10 menit', '2 menit', '25 menit'],
            ['Final', '2 × 12 menit', '3 menit', '30 menit']
          ]
        }
      },
      {
        nomor: 'Bagian 4',
        judul: 'Peraturan Teknis Pertandingan',
        subbagian: [
          {
            judul: 'A. Ketentuan Peserta & Tim',
            butir: [
              'Peserta terdiri dari 6 tim futsal putra perwakilan daerah Wilayah 7 PERMIKOMNAS.',
              'Setiap tim mendaftarkan 5–12 pemain dan 1 orang penanggung jawab/official tim.',
              'Pertandingan dimainkan 5 pemain di lapangan (termasuk penjaga gawang). Laga tidak dapat dimulai/dilanjutkan jika pemain kurang dari 3 orang.',
              'Setiap tim wajib menyiapkan 2 pilihan warna jersey atau rompi pembeda jika terjadi kesamaan warna seragam.'
            ]
          },
          {
            judul: 'B. Sistem Pertandingan & Waktu',
            butir: [
              'Turnamen menggunakan sistem gugur langsung (single elimination).',
              'Dua tim memperoleh slot Bye ke babak semifinal melalui pengundian terbuka saat Technical Meeting.',
              'Waktu pertandingan menggunakan Running Clock (waktu kotor). Penghentian waktu hanya atas arahan wasit.',
              'Tim wajib siap di area pertandingan minimal 10 menit sebelum jadwal tanding. Pemanasan dilakukan di luar slot waktu tanding.'
            ]
          },
          {
            judul: 'C. Ketentuan Skor Imbang (Draw)',
            butir: [
              'Tidak ada babak tambahan (Extra Time).',
              'Jika hasil imbang pada waktu normal, pertandingan langsung dilanjutkan dengan adu tendangan penalti.',
              'Adu penalti dilakukan oleh 5 penendang utama dari setiap tim. Jika masih imbang, dilanjutkan penentuan 1 lawan 1 hingga ada pemenang.'
            ]
          },
          {
            judul: 'D. Kedisiplinan & Ketentuan Khusus',
            butir: [
              'Peraturan permainan mengacu pada Laws of the Game Futsal dengan penyesuaian durasi lokal.',
              'Pemain yang mendapat Kartu Merah tidak diperkenankan melanjutkan pertandingan tersebut.',
              'Protes teknis di lapangan hanya disampaikan oleh Kapten Tim kepada wasit secara sopan dan tertib.',
              'Keterlambatan & WO: Toleransi keterlambatan maksimal 5 menit. Jika melebihi batas waktu toleransi, tim dinyatakan kalah WO.'
            ]
          }
        ]
      }
    ]
  }
}
