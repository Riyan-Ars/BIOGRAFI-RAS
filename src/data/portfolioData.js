export const PROFILE = {
  fullName: 'RIYAN ARYA SYAHPUTRA',
  shortName: 'Riyan Ars',
  initials: 'RAS',
  handle: '@rynars.12',
  badgeRole: 'DEVELOPER',
  badgeSideLabel: 'INFORMATICS & ART',
  badgeBottomLabel: 'PORTFOLIO',
  location: 'Banda Aceh, Indonesia',
  email: 'ras126094@gmail.com',
  heroTitleTop: 'Welcome to',
  heroTitleBottom: 'My Portfolio',
  heroBio:
    'Berawal dari rasa penasaran di dunia kode dan seni visual, sekarang menjadi passion. Aku Riyan Arya Syahputra — mahasiswa IT, Digital Artist & Photographer yang suka bereksperimen dengan web interaktif, ilustrasi digital, dan fotografi untuk mengubah ide menjadi karya yang nyata, bermakna, dan nyaman digunakan.',
  quote: 'Technology is my language. Art is my voice.',
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@rynars.12',
      url: 'https://www.instagram.com/rynars.12?igsh=NWNkY3JmNmMxa2lu',
      accent: 'linear-gradient(135deg, #f58529, #dd2a7b, #8134af)',
    },
    {
      id: 'github',
      name: 'GitHub',
      handle: 'Riyan-Ars',
      url: 'https://github.com/Riyan-Ars',
      accent: 'linear-gradient(135deg, #1e293b, #334155)',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'Riyan Arya Syahputra',
      url: 'https://www.linkedin.com/in/riyan-arya-syahputra-83b8b6290',
      accent: 'linear-gradient(135deg, #0284c7, #2563eb)',
    },
  ],
};

export const EDUCATION = [
  {
    id: 'edu-1',
    institution: 'UIN Ar-Raniry Banda Aceh',
    degree: 'Teknologi Informasi / Informatics Engineering',
    period: '2023 - Sekarang',
    badgeText: 'UIN',
    badgeLogo: './images/edu-uin.png',
    badgeColor: '#16a34a',
  },
  {
    id: 'edu-2',
    institution: 'SMA Negeri 1 Ingin Jaya',
    degree: 'Sekolah Menengah Atas · Aceh Besar',
    period: '2020 - 2023',
    badgeText: 'SMA',
    badgeLogo: './images/edu-sman1.png',
    badgeColor: '#15803d',
  },
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    company: 'Freelance Creative & Graphic Designer',
    role: 'Digital Illustration, Visual Branding & Poster Design',
    period: '2023 - Sekarang',
    badgeText: 'RAS',
    badgeColor: '#dc2626',
  },
  {
    id: 'exp-2',
    company: 'Web Developer & Visual Photographer',
    role: 'Interactive Web UI, Networking & Fine-Art Photography',
    period: '2023 - Sekarang',
    badgeText: 'DEV',
    badgeColor: '#fb923c',
  },
];

export const STATS = [
  {
    id: 'projects',
    count: '4',
    label: 'PROJECTS',
    subtitle: 'Karya sistem & web dibuat',
    icon: 'code',
    targetTab: 'projects',
  },
  {
    id: 'artworks',
    count: '13',
    label: 'CREATIVE WORKS',
    subtitle: 'Ilustrasi digital & fotografi',
    icon: 'palette',
    targetTab: 'gallery',
  },
  {
    id: 'certificates',
    count: '6',
    label: 'SKILLS & CERTS',
    subtitle: 'Kompetensi teknis & kreatif',
    icon: 'award',
    targetTab: 'certificates',
  },
];

export const PLAYLIST_TRACKS = [
  {
    id: 'track-1',
    title: 'Midnight Coding Session',
    artist: 'RAS Studio · Focus Vibes',
    src: './audio.mp3',
    cover: './images/art2.jpg',
    durationLabel: '03:24',
  },
  {
    id: 'track-2',
    title: 'Deep Blue Horizon',
    artist: 'RAS Studio · Lo-Fi Ambient',
    src: './audio1.mp3',
    cover: './images/photo2.jpg',
    durationLabel: '04:05',
  },
];

export const PROJECTS = [
  {
    slug: 'web-portfolio-interaktif',
    title: 'Web Portfolio Interaktif 3D',
    shortDesc:
      'Website portofolio personal interaktif bergaya Midnight Cyber-Glass dengan 3D Physics Lanyard ID Card, Liquid-Glass Navbar, dan galeri karya digital.',
    fullDesc:
      'Platform portofolio dan biografi personal generasi terbaru untuk Riyan Arya Syahputra yang memadukan kredibilitas rekayasa teknologi informasi dengan kedalaman artistik. Dilengkapi simulasi fisika 3D ID Card interaktif menggunakan Three.js, efek refraksi Liquid-Glass pada navigasi mengambang, animasi Border-Beam, pemutar musik terintegrasi, serta buku tamu interaktif.',
    highlights: [
      'Interactive 3D Hanging Lanyard ID Card dengan simulasi fisika drag & swing',
      'Liquid-Glass floating capsule navbar & animated border-beam cards',
      'Showcase terpadu untuk project IT, 13 karya ilustrasi/fotografi, & live guestbook',
    ],
    previewType: 'portfolio',
    coverImage: './images/art2.jpg',
    technologies: ['React', 'Three.js', 'JavaScript', 'HTML5', 'CSS3', 'Vite'],
    demoUrl: '#home',
    repoUrl: 'https://github.com/Riyan-Ars/BIOGRAFI-RAS',
  },
  {
    slug: 'ramadhan-portal',
    title: 'Ramadhan Portal',
    shortDesc:
      'Aplikasi portal berbasis web untuk mengelola jadwal kegiatan, agenda ibadah harian, dan informasi aktivitas selama bulan Ramadhan secara terpusat.',
    fullDesc:
      'Ramadhan Portal dirancang sebagai pusat aktivitas digital selama bulan suci Ramadhan. Dibangun menggunakan arsitektur Python Flask dan basis data SQLite yang ringan namun cepat, portal ini memudahkan pengguna melacak jadwal imsakiyah, catatan target ibadah harian, serta publikasi kegiatan komunitas dalam antarmuka gelap yang bersih dan responsif.',
    highlights: [
      'Dashboard pelacakan aktivitas & jadwal harian Ramadhan secara real-time',
      'Backend ringan berbasis Python Flask dengan penyimpanan terstruktur SQLite',
      'Antarmuka responsif ramah perangkat mobile maupun desktop',
    ],
    previewType: 'ramadhan',
    coverImage: './images/photo3.jpg',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    demoUrl: 'https://github.com/Riyan-Ars',
    repoUrl: 'https://github.com/Riyan-Ars',
  },
  {
    slug: 'campus-network-design',
    title: 'Campus Network Design',
    shortDesc:
      'Simulasi arsitektur jaringan kampus multi-gedung lengkap dengan segmentasi VLAN, dynamic routing OSPF, dan aturan keamanan firewall.',
    fullDesc:
      'Perancangan dan simulasi topologi jaringan skala kampus yang mengutamakan ketersediaan tinggi, isolasi trafik antar departemen, dan keamanan perimeter. Mengimplementasikan pembagian subnet VLSM, segmentasi VLAN untuk staf/mahasiswa/server, protokol dynamic routing multi-area OSPF, serta Access Control List (ACL) pada perangkat Cisco.',
    highlights: [
      'Segmentasi jaringan multi-departemen menggunakan VLAN & Inter-VLAN Routing',
      'Konfigurasi dynamic routing OSPF dengan redundansi jalur utama',
      'Penerapan kebijakan firewall & Access Control List (ACL) untuk proteksi server',
    ],
    previewType: 'network',
    coverImage: './images/photo2.jpg',
    technologies: ['Cisco', 'OSPF', 'VLAN', 'Linux', 'Networking', 'Security'],
    demoUrl: 'https://github.com/Riyan-Ars',
    repoUrl: 'https://github.com/Riyan-Ars',
  },
  {
    slug: 'mini-ctf-arena',
    title: 'Mini CTF Cyber Arena',
    shortDesc:
      'Platform kompetisi Capture The Flag (CTF) mini yang menghadirkan tantangan Web Exploitation, Cryptography, dan Digital Forensics.',
    fullDesc:
      'Mini CTF Cyber Arena merupakan proyek riset antarmuka dan skenario tantangan keamanan siber bagi pemain tingkat pemula hingga menengah. Mencakup rancangan papan skor langsung (live scoreboard), modul soal bertingkat pada kategori Web Exploitation, Cryptography, dan Forensics, serta prototipe pengalaman pengguna modern di Figma.',
    highlights: [
      'Tantangan terkurasi meliputi Web Exploitation, Cryptography, & Forensics',
      'Desain dashboard challenge & live leaderboard berorientasi UX modern',
      'Dirancang untuk pembelajaran praktis dasar keamanan siber',
    ],
    previewType: 'ctf',
    coverImage: './images/art5.jpg',
    technologies: ['Figma', 'UI/UX', 'Cyber Security', 'Python', 'Linux', 'Web'],
    demoUrl: 'https://github.com/Riyan-Ars',
    repoUrl: 'https://github.com/Riyan-Ars',
  },
];

export const GALLERY_ITEMS = [
  { id: 'g1', title: 'Silent Muse', category: 'drawing', image: './images/art1.jpg' },
  { id: 'g2', title: 'Blue Velocity', category: 'drawing', image: './images/art2.jpg' },
  { id: 'g3', title: 'The Untamed Bond', category: 'drawing', image: './images/art3.jpg' },
  { id: 'g4', title: 'Whispers & Ties', category: 'drawing', image: './images/art4.png' },
  { id: 'g5', title: 'Vessel of Chaos', category: 'drawing', image: './images/art5.jpg' },
  { id: 'g6', title: 'Ink-Born Soul', category: 'drawing', image: './images/art6.jpg' },
  { id: 'g7', title: 'Veiled Serenity', category: 'drawing', image: './images/art7.jpg' },
  {
    id: 'g8',
    title: "God's Ray Over the Deep Blue",
    category: 'photography',
    image: './images/photo2.jpg',
  },
  {
    id: 'g9',
    title: 'Wild Grace in Every Drop',
    category: 'photography',
    image: './images/photo1.jpg',
  },
  {
    id: 'g10',
    title: 'The Golden Crown of Suhom',
    category: 'photography',
    image: './images/photo3.jpg',
  },
  {
    id: 'g11',
    title: 'Emerald Solitude',
    category: 'photography',
    image: './images/photo4.jpg',
  },
  {
    id: 'g12',
    title: 'Between Two Horizons',
    category: 'photography',
    image: './images/photo5.jpeg',
  },
  {
    id: 'g13',
    title: 'At Peace with the Tide',
    category: 'photography',
    image: './images/photo6.jpeg',
  },
];

export const CERTIFICATES_AND_SKILLS = [
  {
    id: 'cs-1',
    title: 'Frontend & Interactive Web Development',
    issuer: 'Technical Mastery · Advanced (85%)',
    year: '2024',
    category: 'Engineering',
    desc: 'Pengembangan aplikasi web modern menggunakan React, HTML5, CSS3, JavaScript ES6+, dan grafis interaktif 3D Three.js.',
    level: 85,
  },
  {
    id: 'cs-2',
    title: 'Digital Illustration & Color Theory',
    issuer: 'Creative Mastery · Expert (88%)',
    year: '2024',
    category: 'Digital Art',
    desc: 'Ilustrasi karakter ekspresif, komposisi pencahayaan dramatis, dan penguasaan palet warna digital menggunakan Procreate.',
    level: 88,
  },
  {
    id: 'cs-3',
    title: 'Fine-Art Photography & Color Grading',
    issuer: 'Visual Storytelling · Expert (82%)',
    year: '2024',
    category: 'Photography',
    desc: 'Fotografi lanskap alam Aceh, komposisi natural light, serta penyuntingan tone sinematik di Adobe Lightroom.',
    level: 82,
  },
  {
    id: 'cs-4',
    title: 'UI/UX Interface & Product Design',
    issuer: 'Design Systems · Advanced (80%)',
    year: '2024',
    category: 'UI/UX',
    desc: 'Perancangan wireframe, design system glassmorphism, dan prototipe interaktif berpusat pada pengguna menggunakan Figma.',
    level: 80,
  },
  {
    id: 'cs-5',
    title: 'Database Architecture & SQL',
    issuer: 'Backend Data · Advanced (78%)',
    year: '2024',
    category: 'Database',
    desc: 'Pemodelan relasional basis data, optimasi query SQL, serta integrasi MySQL dan SQLite pada aplikasi web.',
    level: 78,
  },
  {
    id: 'cs-6',
    title: 'Network Engineering & Cyber Security',
    issuer: 'Cisco / Linux · Intermediate (72%)',
    year: '2024',
    category: 'Networking & Sec',
    desc: 'Perancangan topologi VLAN & OSPF di Cisco Packet Tracer, administrasi sistem Linux, serta eksplorasi tantangan CTF.',
    level: 72,
  },
];

export const TECH_STACK = [
  { id: 'react', name: 'React', color: '#61DAFB' },
  { id: 'javascript', name: 'JavaScript', color: '#F7DF1E' },
  { id: 'html5', name: 'HTML5', color: '#E34F26' },
  { id: 'css3', name: 'CSS3', color: '#1572B6' },
  { id: 'threejs', name: 'Three.js', color: '#FFFFFF' },
  { id: 'python', name: 'Python', color: '#3776AB' },
  { id: 'php', name: 'PHP', color: '#777BB4' },
  { id: 'mysql', name: 'MySQL', color: '#00758F' },
  { id: 'figma', name: 'Figma', color: '#F24E1E' },
  { id: 'procreate', name: 'Procreate', color: '#EC4899' },
  { id: 'lightroom', name: 'Lightroom', color: '#31A8FF' },
  { id: 'linux', name: 'Linux', color: '#FCC624' },
  { id: 'cisco', name: 'Packet Tracer', color: '#1BA0D7' },
  { id: 'git', name: 'Git', color: '#F05032' },
  { id: 'github', name: 'GitHub', color: '#F8FAFC' },
  { id: 'vite', name: 'Vite', color: '#646CFF' },
];

export const INITIAL_COMMENTS = [
  {
    id: 'welcome-ras',
    name: 'rynars.12',
    message: 'Haii welcome to my portfolio website 🔥 Jangan lupa tinggalkan pesan atau kesan kalian di sini ya!',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
    avatar: './images/avatar-circle.png',
    isCreator: true,
  },
];
