export interface ScheduleDay {
  tanggal: string
  labelHari: string
  kegiatan: string
  waktu: string
  lokasi: string
  status: string
}

export const SCHEDULE_LIST: ScheduleDay[] = [
  {
    tanggal: '3 Desember 2026',
    labelHari: 'Hari 1',
    kegiatan: 'Pembukaan, Pameran Karya & Rangkaian Lomba',
    waktu: 'Menyusul',
    lokasi: 'Universitas Muhammadiyah PKU Surakarta',
    status: 'Upcoming'
  },
  {
    tanggal: '4 Desember 2026',
    labelHari: 'Hari 2',
    kegiatan: 'Rangkaian Lomba & Pameran Karya',
    waktu: 'Menyusul',
    lokasi: 'Universitas Muhammadiyah PKU Surakarta',
    status: 'Upcoming'
  },
  {
    tanggal: '5 Desember 2026',
    labelHari: 'Hari 3',
    kegiatan: 'Penilaian Juri, Final, Pengumuman & Penutupan',
    waktu: 'Menyusul',
    lokasi: 'Universitas Muhammadiyah PKU Surakarta',
    status: 'Upcoming'
  }
]
