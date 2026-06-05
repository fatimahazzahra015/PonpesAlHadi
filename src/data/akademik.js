export const navUnits = [
  { id: 'kb', name: 'KB Al-Hadi' },
  { id: 'ra', name: 'RA Al-Hadi' },
  { id: 'sdit', name: 'SDIT Nurul Huda' },
  { id: 'mts', name: 'MTs Plus' },
  { id: 'ma', name: 'MA Plus' },
  { id: 'stit', name: 'STIT Al-Hadi' },
  { id: 'madin', name: 'Madin Nurul Huda' },
  { id: 'pesantren', name: 'Ponpes Al-Hadi' }
]

export const unitDetails = {
  kb: {
    description: 'KB Al-Hadi adalah unit pendidikan anak usia dini (PAUD) yang dirancang untuk memberikan pengalaman belajar yang menyenangkan dan islami bagi anak-anak usia 2–4 tahun. Dengan pendekatan Fun Learning, anak-anak diajak bermain sambil belajar dalam lingkungan yang aman dan penuh kasih sayang.',
    stats: [
      { label: 'NPSN', value: '69912345' },
      { label: 'Status', value: 'Swasta · Akreditasi B' },
      { label: 'Jumlah Siswa', value: '35 Anak' },
      { label: 'Jumlah Guru', value: '4 Tutor' },
      { label: 'Kurikulum', value: 'Kurikulum Merdeka (Fase Fondasi)' }
    ],
    programs: ['Ruang Bermain Indoor', 'Area Bermain Outdoor', 'Sentra Motorik', 'Pengasuh Bersertifikat', 'Kelas Mengaji Harian', 'Toilet Ramah Anak']
  },
  ra: {
    description: 'RA Al-Hadi adalah Raudhatul Athfal setingkat Taman Kanak-kanak di bawah naungan Kementerian Agama. Menggunakan kurikulum terpadu yang menggabungkan pendidikan agama Islam dengan stimulasi perkembangan anak usia dini secara optimal.',
    stats: [
      { label: 'NPSN', value: '69912346' },
      { label: 'Status', value: 'Swasta · Akreditasi A' },
      { label: 'Jumlah Siswa', value: '48 Anak' },
      { label: 'Jumlah Guru', value: '6 Tutor' },
      { label: 'Kurikulum', value: 'Kurikulum Kemenag + Merdeka' }
    ],
    programs: ['Ruang Kelas Interaktif', 'Perpustakaan Mini', 'Lab Sains Anak', 'Taman Outdoor', 'Kelas Baca Tulis', 'Aula Kegiatan']
  },
  sdit: {
    description: 'SD IT Nurul Huda adalah sekolah dasar Islam terpadu yang memadukan kurikulum Diknas dengan kurikulum pesantren. Siswa dibekali ilmu pengetahuan umum, akhlak, dan spiritualitas melalui program tahfidz dan pembiasaan ibadah.',
    stats: [
      { label: 'NPSN', value: '69912347' },
      { label: 'Status', value: 'Swasta · Akreditasi A' },
      { label: 'Jumlah Siswa', value: '210 Siswa' },
      { label: 'Jumlah Guru', value: '18 Pengajar' },
      { label: 'Kurikulum', value: 'Diknas + Muatan Pesantren' }
    ],
    programs: ['Kelas Full Day', 'Lab Komputer', 'Masjid Sekolah', 'Perpustakaan Digital', 'Lapangan Olahraga', 'Kantin Sehat']
  },
  mts: {
    description: 'MTs Plus Al-Hadi adalah Madrasah Tsanawiyah yang mengintegrasikan kurikulum Kemenag dengan pengajaran kitab kuning dasar, membangun fondasi kokoh antara ilmu agama, sains, dan akhlakul karimah.',
    stats: [
      { label: 'NPSN', value: '69912348' },
      { label: 'Status', value: 'Swasta · Akreditasi A' },
      { label: 'Jumlah Siswa', value: '185 Siswa' },
      { label: 'Jumlah Guru', value: '22 Pengajar' },
      { label: 'Kurikulum', value: 'Kemenag + Kitab Kuning' }
    ],
    programs: ['Laboratorium IPA', 'Lab Komputer', 'Aula Serbaguna', 'Asrama Santri', 'Masjid', 'Perpustakaan']
  },
  ma: {
    description: 'MA Plus Al-Hadi adalah Madrasah Aliyah dengan peminatan MIPA dan IPS yang mempersiapkan siswa ke perguruan tinggi terbaik — dengan bekal akademik unggul dan spiritual yang kokoh.',
    stats: [
      { label: 'NPSN', value: '69912349' },
      { label: 'Status', value: 'Swasta · Akreditasi A' },
      { label: 'Jumlah Siswa', value: '160 Siswa' },
      { label: 'Jumlah Guru', value: '20 Pengajar' },
      { label: 'Kurikulum', value: 'Kemenag + Peminatan' }
    ],
    programs: ['Lab MIPA Lengkap', 'Ruang Multimedia', 'Studio Bahasa', 'Perpustakaan Riset', 'Aula', 'Koperasi Santri']
  },
  stit: {
    description: 'Sekolah Tinggi Ilmu Tarbiyah Al-Hadi adalah perguruan tinggi pencetak pendidik profesional dan amanah. Prodi PAI dan PGMI berkontribusi mencetak guru-guru berkualitas untuk umat.',
    stats: [
      { label: 'NPSN', value: '69912350' },
      { label: 'Status', value: 'Swasta · Akreditasi Baik' },
      { label: 'Jumlah Mahasiswa', value: '280 Orang' },
      { label: 'Jumlah Dosen', value: '24 Dosen' },
      { label: 'Program Studi', value: 'S1 PAI & S1 PGMI' }
    ],
    programs: ['Lab Microteaching', 'Perpustakaan Digital', 'Ruang Seminar', 'Masjid Kampus', 'Klinik Akademik', 'Aula Wisuda']
  },
  madin: {
    description: 'Madrasah Diniyah Nurul Huda fokus pada pengajaran kitab kuning dan ilmu-ilmu alat, hadir untuk menjaga tradisi salaf di tengah modernisasi dan memastikan generasi muda terhubung dengan warisan ulama.',
    stats: [
      { label: 'NPSN', value: '69912351' },
      { label: 'Status', value: 'Swasta · Non-Formal' },
      { label: 'Jumlah Santri', value: '95 Santri' },
      { label: 'Jumlah Asatidz', value: '8 Pengajar' },
      { label: 'Kurikulum', value: 'Salaf + Sorogan Bandongan' }
    ],
    programs: ['Ruang Kajian', 'Kitab Kuning Lengkap', 'Musholla', 'Asrama Diniyah', 'Kelas Sorogan', 'Perpustakaan Turats']
  },
  pesantren: {
    description: 'Pondok Pesantren Al-Hadi adalah jantung dari seluruh ekosistem pendidikan yayasan. Dengan program unggulan tahfidz Al-Qur\'an dan penguasaan kitab kuning, pesantren mencetak generasi santri yang berilmu, berakhlak, dan mandiri.',
    stats: [
      { label: 'NPSN', value: '69912352' },
      { label: 'Status', value: 'Swasta · Muadalah' },
      { label: 'Jumlah Santri', value: '340 Santri' },
      { label: 'Jumlah Asatidz', value: '28 Pengajar' },
      { label: 'Kurikulum', value: 'Tahfidz + Kitab Kuning' }
    ],
    programs: ['Asrama Putra & Putri', 'Masjid Utama', 'Ruang Tahfidz', 'Dapur Umum', 'Klinik Santri', 'Lapangan Olahraga']
  }
}
