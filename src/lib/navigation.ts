export type NavItem = {
  title: string;
  href: string;
  target?: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Profil',
    href: '#',
    children: [
      { title: 'Visi dan Misi', href: '#' },
      { title: 'Struktur Organisasi', href: '#' },
      { title: 'Tugas Pokok dan Fungsi', href: '#' },
      { title: 'OPD', href: '#' },
    ],
  },
  {
    title: 'Berita',
    href: '/berita',
  },
  {
    title: 'Informasi',
    href: '#',
    children: [
      { title: 'Harga Komoditi', href: '#' },
      { title: 'RKPD', href: '#' },
      { title: 'RPJMD', href: '#' },
    ],
  },
  {
    title: 'Galeri',
    href: '#',
    children: [
      { title: 'Foto', href: '#' },
      { title: 'Video', href: '#' },
    ],
  },
  {
    title: 'LPSE',
    href: 'https://spse.inaproc.id/serambagiantimurkab',
    target: '_blank',
  },
  {
    title: 'PPID',
    href: 'http://ppid.serambagiantimurkab.go.id',
    target: '_blank',
  },
  {
    title: 'IPKD',
    href: '#',
    children: [
      {
        title: 'Thn. 2025',
        href: '#',
        children: [
          { title: 'PERDA NO. 1 THN 2025', href: '#' },
          { title: 'PERBUP 36 THN 2024', href: '#' },
        ],
      },
      { title: 'Thn. 2024', href: '#' },
      { title: 'Thn. 2023', href: '#' },
    ],
  },
  {
    title: 'Aplikasi',
    href: '#',
    children: [
      {
        title: 'aplikasi seran',
        href: 'https://seran.serambagiantimurkab.go.id',
        target: '_blank',
      },
    ],
  },
];
