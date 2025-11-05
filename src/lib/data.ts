import { PlaceHolderImages } from './placeholder-images';

function getImage(id: string) {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback for safety, though this should not happen if IDs are correct
    return {
      imageUrl: `https://picsum.photos/seed/${id}/600/400`,
      imageHint: 'placeholder',
    };
  }
  return { imageUrl: image.imageUrl, imageHint: image.imageHint };
}

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  imageHint: string;
  summary: string;
  content: string;
};

export const articles: Article[] = [
  {
    slug: 'pengumuman-hasil-seleksi-administrasi-jptp-sekda-2025',
    title: 'Pengumuman Hasil Seleksi Administrasi JPTP Sekda Kabupaten Seram Bagian Timur Tahun 2025',
    category: 'Pengumuman',
    date: 'Senin, 15 September 2025',
    summary: 'Hasil seleksi administrasi untuk Jabatan Pimpinan Tinggi Pratama Sekretaris Daerah telah diumumkan.',
    content: `Berdasarkan Berita Acara Rapat Panitia Seleksi Terbuka Jabatan Pimpinan Tinggi Pratama Sekretaris Daerah Kabupaten Seram Bagian Timur Nomor 04/PANSEL-JPT/SBT/IX/2025 tanggal 15 September 2025 tentang Hasil Seleksi Administrasi, dengan ini diumumkan nama-nama pelamar yang memenuhi syarat untuk mengikuti tahapan selanjutnya. Para peserta diharapkan mempersiapkan diri untuk tes kompetensi yang akan dilaksanakan pada tanggal 20-22 September 2025.`,
    ...getImage('article-1'),
  },
  {
    slug: 'pemkab-sbt-umumkan-3258-formasi-pppk-paruh-waktu',
    title: 'Pemkab SBT Umumkan 3.258 Formasi PPPK Paruh Waktu, Peserta Wajib Pemberkasan',
    category: 'Pengumuman',
    date: 'Minggu, 14 September 2025',
    summary: 'Pemerintah Kabupaten Seram Bagian Timur membuka 3.258 formasi PPPK paruh waktu. Peserta yang lolos seleksi awal diwajibkan melakukan pemberkasan ulang.',
    content: `Pemerintah Kabupaten Seram Bagian Timur (SBT) secara resmi mengumumkan pembukaan 3.258 formasi Pegawai Pemerintah dengan Perjanjian Kerja (PPPK) paruh waktu untuk tahun anggaran 2025. Formasi ini tersebar di berbagai instansi dan ditujukan untuk tenaga honorer yang telah terdata. Peserta yang dinyatakan lolos seleksi awal diwajibkan untuk segera melakukan proses pemberkasan ulang sesuai jadwal yang telah ditentukan. Kepala Badan Kepegawaian dan Pengembangan Sumber Daya Manusia (BKPSDM) SBT menekankan pentingnya kelengkapan dokumen agar proses verifikasi berjalan lancar.`,
    ...getImage('article-2'),
  },
  {
    slug: 'anggota-dprd-dukung-program-hilirisasi-sagu',
    title: 'Anggota DPRD Provinsi Maluku Dukung Program Hilirisasi Sagu di Kabupaten SBT',
    category: 'Ekonomi & Pembangunan Daerah',
    date: 'Minggu, 24 Agustus 2025',
    summary: 'Dukungan penuh dari DPRD Provinsi Maluku untuk program hilirisasi sagu diharapkan dapat meningkatkan nilai ekonomi dan kesejahteraan petani sagu di SBT.',
    content: `Anggota Dewan Perwakilan Rakyat Daerah (DPRD) Provinsi Maluku menyatakan dukungan penuh terhadap program hilirisasi sagu yang digagas oleh Pemerintah Kabupaten Seram Bagian Timur. Dalam kunjungan kerjanya, para legislator meninjau langsung potensi perkebunan sagu dan industri pengolahan skala kecil. Program ini diharapkan dapat meningkatkan nilai tambah produk sagu, dari bahan mentah menjadi produk olahan bernilai jual tinggi, yang pada akhirnya akan berdampak positif pada peningkatan kesejahteraan petani sagu lokal.`,
    ...getImage('article-3'),
  },
  {
    slug: 'lomba-hut-ri-ke-80-di-sbt',
    title: 'Lomba HUT RI ke-80 di SBT, Wujud Partisipasi Masyarakat dalam Mengisi Kemerdekaan',
    category: 'Berita OPD',
    date: 'Minggu, 03 Agustus 2025',
    summary: 'Berbagai perlombaan rakyat meriahkan perayaan HUT RI ke-80 di Kabupaten Seram Bagian Timur, menunjukkan semangat dan partisipasi aktif masyarakat.',
    content: `Dalam rangka memeriahkan Hari Ulang Tahun (HUT) Kemerdekaan Republik Indonesia yang ke-80, masyarakat di berbagai kecamatan di Kabupaten Seram Bagian Timur (SBT) menggelar serangkaian perlombaan tradisional. Kegiatan ini merupakan wujud partisipasi aktif warga dalam mengisi kemerdekaan dengan semangat kebersamaan dan sportivitas. Bupati SBT dalam sambutannya mengapresiasi inisiatif masyarakat dan berharap semangat gotong royong terus terjaga.`,
    ...getImage('article-4'),
  },
  {
    slug: 'sbt-expo-didorong-jadi-agenda-tahunan',
    title: 'SBT Expo Didorong Jadi Agenda Tahunan, Bupati SBT Tekankan Kolaborasi dan Inovasi Ekonomi Kreatif',
    category: 'Artikel',
    date: 'Minggu, 03 Agustus 2025',
    summary: 'Bupati SBT mendorong agar SBT Expo menjadi agenda tahunan untuk mempromosikan produk lokal dan inovasi ekonomi kreatif daerah.',
    content: `Melihat antusiasme peserta dan pengunjung, Bupati Seram Bagian Timur (SBT) mendorong agar SBT Expo dapat menjadi agenda tahunan. Beliau menekankan pentingnya kolaborasi antara pemerintah, pelaku usaha, dan komunitas kreatif untuk terus berinovasi. SBT Expo diharapkan menjadi platform utama untuk mempromosikan produk unggulan lokal, menarik investasi, dan menggerakkan roda perekonomian kreatif di kabupaten ini.`,
    ...getImage('article-5'),
  },
  {
    slug: 'pemkab-sbt-gelar-fgd-potensi-produksi-sagu',
    title: 'Pemkab SBT Gelar FGD Potensi Produksi Sagu, Menuju Sentra Inovasi Sagu di Maluku',
    category: 'Pertanian & Pangan / Pembangunan Daerah',
    date: 'Rabu, 05 November 2025',
    summary: 'Pemerintah Kabupaten Seram Bagian Timur (SBT) melalui Dinas Pertanian bekerja sama dengan Masyarakat Sagu Indonesia (Massi) menggelar Forum Group Discussion (FGD) bertajuk Potensi Produksi Sagu di Kabupaten Seram Bagian Timur. Kegiatan ini menjadi langkah strategis menuju terwujudnya SBT sebagai sentra inovasi dan produksi sagu di Provinsi Maluku.',
    content: `Pemerintah Kabupaten Seram Bagian Timur (SBT) melalui Dinas Pertanian bekerja sama dengan Masyarakat Sagu Indonesia (Massi) menggelar Forum Group Discussion (FGD) bertajuk Potensi Produksi Sagu di Kabupaten Seram Bagian Timur. Kegiatan ini menjadi langkah strategis menuju terwujudnya SBT sebagai sentra inovasi dan produksi sagu di Provinsi Maluku. Acara yang dihadiri oleh para ahli, petani, dan pelaku industri ini membahas berbagai tantangan dan peluang dalam pengembangan komoditas sagu. Bupati dalam sambutannya menegaskan komitmen pemerintah daerah untuk memberikan dukungan penuh, baik dari segi kebijakan maupun infrastruktur, demi mewujudkan visi tersebut.`,
    ...getImage('article-6'),
  },
  {
    slug: 'bupati-sbt-buka-hut-idi-ke-75',
    title: 'Bupati SBT Buka Rangkaian Kegiatan HUT ke-75 Ikatan Dokter Indonesia',
    category: 'Pemerintahan & Kesehatan',
    date: 'Jumat, 31 Oktober 2025',
    summary: 'Bupati SBT Fachri Husni Alkatiri membuka rangkaian kegiatan HUT ke-75 Ikatan Dokter Indonesia (IDI) di Pantai Wailola, Kota Bula. Kegiatan bertema “75 Tahun IDI Berkarya Membangun Negeri” diisi dengan jalan sehat, senam, dan pembagian hadiah bersama masyarakat.',
    content: `Bupati SBT Fachri Husni Alkatiri secara resmi membuka rangkaian kegiatan dalam rangka Hari Ulang Tahun (HUT) ke-75 Ikatan Dokter Indonesia (IDI) yang berpusat di Pantai Wailola, Kota Bula. Acara yang mengusung tema “75 Tahun IDI Berkarya Membangun Negeri” ini diisi dengan berbagai kegiatan yang melibatkan masyarakat luas, seperti jalan sehat, senam bersama, dan pembagian hadiah. Dalam pidatonya, Bupati mengapresiasi dedikasi para dokter di SBT dan berharap IDI terus menjadi mitra strategis pemerintah dalam meningkatkan kualitas layanan kesehatan bagi seluruh masyarakat.`,
    ...getImage('article-7'),
  },
];

export type Banner = {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  link: string;
};

export const banners: Banner[] = [
  {
    id: 'banner-1',
    title: 'Info Sagu',
    link: '#',
    ...getImage('banner-1'),
  },
  {
    id: 'banner-2',
    title: 'BangSagu',
    link: '#',
    ...getImage('banner-2'),
  },
];

export type RelatedLink = {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  url: string;
};

export const relatedLinks: RelatedLink[] = [
  {
    id: 'link-1',
    title: 'KEMENPAN RB',
    url: 'https://www.menpan.go.id/site/',
    ...getImage('link-kemenpan-rb'),
  },
  {
    id: 'link-2',
    title: 'OSS',
    url: 'https://oss.go.id/',
    ...getImage('link-oss'),
  },
  {
    id: 'link-3',
    title: 'SDPDN KEMENDAGRI',
    url: 'https://e-database.kemendagri.go.id/',
    ...getImage('link-sdpdn-kemendagri'),
  },
  {
    id: 'link-4',
    title: 'KEMENDESA',
    url: 'https://kemendesa.go.id/',
    ...getImage('link-kemendesa'),
  },
  {
    id: 'link-5',
    title: 'KEMENKOMDIGI',
    url: 'https://www.komdigi.go.id/',
    ...getImage('link-kemenkomdigi'),
  },
  {
    id: 'link-6',
    title: 'LAPOR.GO.ID',
    url: 'https://lapor.go.id',
    ...getImage('link-lapor'),
  },
];


export type Infographic = {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
};

export const infographics: Infographic[] = [
  {
    id: 'infographic-1',
    title: 'Ukar Sengan',
    ...getImage('infographic-1'),
  },
  {
    id: 'infographic-2',
    title: 'Info Haji',
    ...getImage('infographic-2'),
  },
];
