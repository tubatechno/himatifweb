import { SITE_DATA } from "./site";

const latitude = -7.5337376;
const longitude = 110.8165727;

export interface EventOrganizer {
  nama: string;
  peran: string;
  path: string;
  inisial: string;
}

export interface EventData {
  nama: string;
  singkatan: string;
  tagline: string;
  penyelenggara: string;
  tuanRumah: string;
  institusiTuanRumah: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  tanggalTeks: string;
  zonaWaktu: string;
  statusPendaftaranBuka: boolean;
  batasPendaftaran: string;
  linkPendaftaranAkademik: string;
  linkPendaftaranNonAkademik: string | null;
  linkDokumentasi: string | null;
  kontak: {
    whatsapp: string;
    whatsappLink: string;
    email: string;
  };
  lokasi: {
    nama: string;
    latitude: number;
    longitude: number;
    mapsUrl: string;
    detailVenue: string;
    embedUrl: string;
    directionsUrl: string;
    alamat: string;
    kota: string;
    petunjuk: string;
  };
  tentang: {
    ringkasan: string;
    deskripsiLengkap: string[];
  };
  organizers: EventOrganizer[];
  mitra: {
    sponsor: string;
    mediaPartner: string;
  };
}

export const EVENT_DATA: EventData = {
  nama: "Festival Teknologi Jawa Tengah",
  singkatan: "FTJ 2026",
  tagline: "Beyond Code: Empowering Digital Talents",
  penyelenggara: "Permikomnas Jateng",
  tuanRumah: SITE_DATA.nama,
  institusiTuanRumah: SITE_DATA.institusi,
  tanggalMulai: "2026-12-03T00:00:00+07:00",
  tanggalSelesai: "2026-12-05T23:59:59+07:00",
  tanggalTeks: "3 – 5 Desember 2026",
  zonaWaktu: "WIB (UTC+7)",
  statusPendaftaranBuka: true,
  batasPendaftaran: "1 Desember 2026",
  linkPendaftaranAkademik:
    "https://docs.google.com/forms/d/e/1FAIpQLSfF7tubuReqHIOHL_HEPOwiLMSCGchg_zSS7cwGI3DVV-tVkQ/viewform",
  linkPendaftaranNonAkademik:
    "https://docs.google.com/forms/d/e/1FAIpQLSfx61NFVEFa__p0JXBvstzK7CIuijPpSMgm2bqscxR1zPx2FQ/viewform",
  linkDokumentasi: null,
  kontak: {
    whatsapp: "082133307662",
    whatsappLink: "https://wa.me/6282133307662",
    email: "himatif@umpku.ac.id",
  },
  lokasi: {
    nama: "Universitas Muhammadiyah PKU Surakarta",
    latitude,
    longitude,
    mapsUrl: "https://maps.app.goo.gl/J9g9xomLCiTKv76r8",
    detailVenue: "Menyusul",
    embedUrl: `https://www.google.com/maps?q=${latitude},${longitude}&z=17&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
    alamat: "Universitas Muhammadiyah PKU Surakarta",
    kota: "Surakarta, Jawa Tengah",
    petunjuk:
      "Detail gedung, ruang kompetisi, dan petunjuk transportasi akan diinformasikan panitia menjelang pelaksanaan acara.",
  },
  tentang: {
    ringkasan:
      "Festival Teknologi Jawa Tengah (FTJ 2026) adalah ajang kompetisi teknologi informasi tingkat mahasiswa yang bertujuan mencetak dan memberdayakan talenta digital berdaya saing.",
    deskripsiLengkap: [
      `Festival Teknologi Jawa Tengah merupakan agenda kolaboratif yang diselenggarakan oleh Permikomnas Wilayah Jawa Tengah. Pada edisi tahun 2026, ${SITE_DATA.nama} (${SITE_DATA.namaLengkap}, ${SITE_DATA.institusi}) bertindak sebagai tuan rumah penyelenggara.`,
      'Mengusung tema "Beyond Code: Empowering Digital Talents", FTJ 2026 menghadirkan kategori Akademik (Web Development & Game Development) serta Non-Akademik (Futsal Putra, Voli Putri, Badminton, & MLBB). Rangkaian kegiatan berlangsung selama 3 hari pada 3–5 Desember 2026 di Universitas Muhammadiyah PKU Surakarta.',
    ],
  },
  organizers: [
    {
      nama: "Permikomnas Jateng",
      peran: "Penyelenggara Utama",
      path: "/logos/permikomnas.png",
      inisial: "PKN",
    },
    {
      nama: SITE_DATA.nama,
      peran: "Tuan Rumah Pelaksana",
      path: SITE_DATA.logo,
      inisial: "Himatif",
    },
    {
      nama: "UMPKU Surakarta",
      peran: "Institusi Tuan Rumah",
      path: "/logos/umpku.png",
      inisial: "UMPKU",
    },
  ],
  mitra: {
    sponsor: "Menyusul",
    mediaPartner: "Menyusul",
  },
};
