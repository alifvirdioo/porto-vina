/**
 * Single source of truth for every piece of content on the site.
 *
 * - Every text is bilingual: { id: "...", en: "..." }.
 * - Text that starts with "[ISI:" / "[FILL:" is a PLACEHOLDER. It is visible
 *   during development (dashed outline) and hidden in production builds, unless
 *   NEXT_PUBLIC_SHOW_PLACEHOLDERS=true. Replace it with real data when ready.
 * - Facts come from the portfolio PDF. Nothing here is invented: when the PDF
 *   has no data (metrics, durations, links), a placeholder is used instead.
 */
import type {
  Activity,
  Certificate,
  Experience,
  Fact,
  ImageRef,
  L,
  Project,
  Publication,
  RoleFit,
  Skill,
} from "./types";

const t = (id: string, en: string): L => ({ id, en });

/** Placeholder helper: keeps the "[ISI:" / "[FILL:" prefix consistent. */
const ph = (id: string, en: string): L => ({ id: `[ISI: ${id}]`, en: `[FILL: ${en}]` });

const img = (
  src: string,
  width: number,
  height: number,
  alt: L,
  caption?: L,
): ImageRef => ({ src: `/images/${src}`, width, height, alt, caption });

// ---------------------------------------------------------------------------
// Profile & contact
// ---------------------------------------------------------------------------

export const profile = {
  name: "Vina Ayu Miranda",
  credential: "S.I.Kom",
  years: "2022–2026",
  pillars: [t("Komunikasi", "Communication"), t("Media Specialist", "Media Specialist"), t("Jurnalistik", "Journalism")],
  tagline: t(
    "Lulusan Ilmu Komunikasi yang terbiasa meliput, menulis, dan tampil di depan kamera — dari ruang redaksi Portal JTV hingga siaran langsung Instagram.",
    "Communication graduate trained to report, write and present on camera — from the Portal JTV newsroom to Instagram live broadcasts.",
  ),
  location: t("Surabaya & Sidoarjo, Jawa Timur", "Surabaya & Sidoarjo, East Java"),
  status: t("Terbuka untuk peluang kerja", "Open to work"),
  targetRoles: [
    t("Social Media Specialist", "Social Media Specialist"),
    t("Jurnalis", "Journalist"),
    t("Copywriter", "Copywriter"),
    t("Content Writer", "Content Writer"),
    t("Humas / Public Relations", "Public Relations"),
  ],
  heroPortrait: img("hero/vina-cutout.png", 219, 508, t("Foto Vina Ayu Miranda mengenakan blazer hitam", "Portrait of Vina Ayu Miranda in a black blazer")),
  aboutPortrait: img("about/vina-portrait.png", 383, 502, t("Vina Ayu Miranda tersenyum dengan jaket almamater", "Vina Ayu Miranda smiling in her campus jacket")),
};

export const contact = {
  email: "vinaamiranda99@gmail.com",
  whatsappDisplay: "+62 882-0226-23006",
  whatsappUrl: "https://wa.me/62882022623006",
  linkedinUrl: "https://www.linkedin.com/in/vinaayumiranda",
  linkedinHandle: "in/vinaayumiranda",
  instagramUrl: "https://www.instagram.com/finaayuu_",
  instagramHandle: "@finaayuu_",
  /**
   * Decoded from the QR code in the PDF. It is a dynamic-QR redirect that can
   * expire: replace it with a direct link (Google Drive / PDF in /public).
   */
  cvUrl: "https://qr.generatorqr.com/CQJNIIpSS",
  cvQr: img("skills/cv-qr.png", 253, 248, t("QR code menuju Curriculum Vitae Vina", "QR code linking to Vina's Curriculum Vitae")),
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const about = {
  lede: t(
    "Sarjana Ilmu Komunikasi UPN “Veteran” Jawa Timur (IPK 3,57/4,00) dengan pengalaman di divisi Spesialis Media Berita dan Media Sosial. Saat magang di JTV Rek, saya memperoleh dan mengelola data informan utama untuk produksi berita di Kota Surabaya dan Sidoarjo — sehingga public speaking, copywriting, dan pengelolaan media sosial sudah menjadi rutinitas kerja saya.",
    "Communication Science graduate from UPN “Veteran” Jawa Timur (GPA 3.57/4.00) with hands-on experience in a News Media and Social Media Specialist division. During my internship at JTV Rek, I sourced and managed key informant data for news production across Surabaya and Sidoarjo — making public speaking, copywriting and social media management part of my daily routine.",
  ),
  strengths: [
    {
      title: t("Siap Redaksi", "Newsroom-ready"),
      body: t(
        "Merencanakan topik, menghubungi narasumber, hingga menulis berita yang terbit di Portal JTV.",
        "Plans story topics, reaches out to sources and writes news published on Portal JTV.",
      ),
    },
    {
      title: t("Percaya Diri di Depan Kamera", "Confident on camera & mic"),
      body: t(
        "Host Instagram Live BIBINAMU, host podcast humas, dan pemateri di sekolah.",
        "Hosted BIBINAMU Instagram Lives, a PR podcast, and school workshops as a speaker.",
      ),
    },
    {
      title: t("Menulis Berbasis Riset", "Research-backed writer"),
      body: t(
        "Dua artikel ilmiah terbit di jurnal terakreditasi SINTA dan terbiasa memverifikasi data sebelum publikasi.",
        "Two peer-reviewed articles in SINTA-accredited journals, used to fact-checking before anything goes live.",
      ),
    },
  ],
  traits: [t("Komunikatif", "Communicative"), t("Teliti", "Detail-oriented"), t("Adaptif", "Adaptable"), t("Kolaboratif", "Collaborative")],
};

export const facts: Fact[] = [
  { value: 3.57, decimals: 2, suffix: "/4", label: t("IPK S1 Ilmu Komunikasi", "GPA, Communication Science") },
  { value: 2, label: t("Publikasi jurnal SINTA", "SINTA journal publications") },
  { value: 6, label: t("Sertifikat & penghargaan", "Certificates & awards") },
  { value: 450, label: t("Skor English Proficiency Test", "English Proficiency Test score") },
];

// ---------------------------------------------------------------------------
// Role fit — "why hire Vina" mapped to each target role
// ---------------------------------------------------------------------------

export const roleFit: RoleFit[] = [
  {
    role: t("Social Media Specialist", "Social Media Specialist"),
    proof: t(
      "Mengusulkan ide konten media sosial lintas divisi di Portal JTV dan memandu Instagram Live BIBINAMU sambil memantau interaksi penonton.",
      "Pitched cross-team social media content ideas at Portal JTV and hosted BIBINAMU Instagram Lives while monitoring audience interaction.",
    ),
    evidence: [t("Portal JTV", "Portal JTV"), t("IG Live BIBINAMU", "BIBINAMU IG Live"), t("Infografis Persma", "Persma infographics")],
  },
  {
    role: t("Jurnalis", "Journalist"),
    proof: t(
      "Liputan lapangan di Surabaya–Sidoarjo, mengelola data informan utama, dan dilantik sebagai wartawan pers mahasiswa.",
      "Field reporting in Surabaya–Sidoarjo, managing key informant data, and sworn in as a student press journalist.",
    ),
    evidence: [t("Liputan Rumdis Wawali", "Deputy Mayor coverage"), t("Pelantikan Wartawan 2024", "Journalist Inauguration 2024")],
  },
  {
    role: t("Copywriter", "Copywriter"),
    proof: t(
      "Menulis caption dan narasi visual infografis, serta memeriksa kelayakan narasi sebelum dipublikasikan ke media sosial.",
      "Writes captions and visual narratives for infographics, and reviews narrative quality before social media publication.",
    ),
    evidence: [t("Infografis Efek Pemilu", "Election infographic"), t("Konten sosial Portal JTV", "Portal JTV social content")],
  },
  {
    role: t("Content Writer", "Content Writer"),
    proof: t(
      "Merencanakan content writing ringan untuk website Portal JTV; artikelnya terbit dengan byline sendiri.",
      "Planned light-read content for the Portal JTV website; her article was published under her own byline.",
    ),
    evidence: [t("Artikel QRIS Kampung Ramadhan", "QRIS Ramadan Village article"), t("2 jurnal SINTA", "2 SINTA papers")],
  },
  {
    role: t("Humas / Public Relations", "Public Relations"),
    proof: t(
      "Narahubung dan host Podcast Manajemen Humas, peneliti kinerja Humas Aula Media Group, dan pemateri literasi digital.",
      "Talent liaison and host of a PR Management podcast, researcher of Aula Media Group's PR performance, and digital literacy speaker.",
    ),
    evidence: [t("Podcast Humas", "PR podcast"), t("Jurnal SINTA 5", "SINTA 5 paper"), t("Sosialisasi SMAN 1 Gedangan", "SMAN 1 Gedangan workshop")],
  },
];

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const education = {
  degree: t("S1 Ilmu Komunikasi", "Bachelor of Communication Science"),
  title: "S.I.Kom",
  university: "Universitas Pembangunan Nasional “Veteran” Jawa Timur",
  years: "2022–2026",
  gpa: "3,57 / 4,00",
  gpaEn: "3.57 / 4.00",
  logo: img("education/upn-logo.png", 227, 222, t("Logo UPN “Veteran” Jawa Timur", "UPN “Veteran” Jawa Timur logo")),
  thesisLabel: t("Skripsi", "Undergraduate thesis"),
  thesis: t(
    "Manajemen Privasi Komunikasi Anak Perempuan Korban Perceraian dalam Memilih Kriteria Pasangan Ideal",
    "Communication Privacy Management of Daughters of Divorce in Choosing Ideal Partner Criteria",
  ),
  thesisNote: t("Dipublikasikan di jurnal Academia Open (SINTA 3), 2026.", "Published in Academia Open (SINTA 3), 2026."),
  thesisHref: "https://doi.org/10.21070/acopen.11.2026.14696",
  previous: t("SMK Negeri 10 Surabaya — Usaha Perjalanan Wisata", "SMK Negeri 10 Surabaya — Travel Business vocational program"),
  gallery: [
    img("education/graduation.jpg", 534, 608, t("Vina berfoto di samping papan ucapan kelulusan", "Vina next to a graduation congratulations board")),
    img("education/class-presentation.jpg", 597, 377, t("Vina presentasi di depan kelas", "Vina presenting in front of a class")),
    img("education/campus-speaking.jpg", 375, 314, t("Vina berbicara dengan mikrofon dalam acara kampus", "Vina speaking with a microphone at a campus event")),
  ],
};

// ---------------------------------------------------------------------------
// Skills & tools
// ---------------------------------------------------------------------------

export const hardSkills: Skill[] = [
  { name: t("Jurnalistik", "Journalism"), icon: "Newspaper", usedIn: t("Portal JTV, Persma", "Portal JTV, student press") },
  { name: t("Copywriting", "Copywriting"), icon: "PenLine", usedIn: t("Caption & infografis", "Captions & infographics") },
  { name: t("Content Writing", "Content Writing"), icon: "FileText", usedIn: t("Website Portal JTV", "Portal JTV website") },
  { name: t("Media Sosial", "Social Media"), icon: "Share2", usedIn: t("IG Live, konten JTV", "IG Live, JTV content") },
  { name: t("Riset & Pengembangan", "Research & Development"), icon: "Search", usedIn: t("2 jurnal SINTA", "2 SINTA papers") },
  { name: t("Media Pembelajaran", "Learning Media"), icon: "Presentation", usedIn: t("SMAN 1 Gedangan, SDN Semambung", "SMAN 1 Gedangan, SDN Semambung") },
  { name: t("Microsoft Office & Google Workspace", "Microsoft Office & Google Workspace"), icon: "LayoutGrid", usedIn: t("Pelatihan MS Word", "MS Word training") },
];

export const softSkills: Skill[] = [
  { name: t("Public Speaking", "Public Speaking"), icon: "Mic" },
  { name: t("Komunikasi", "Communication"), icon: "MessagesSquare" },
  { name: t("Kepemimpinan", "Leadership"), icon: "Users" },
  { name: t("Kerja Tim & Kolaborasi", "Teamwork & Collaboration"), icon: "Handshake" },
  { name: t("Pemecahan Masalah", "Problem Solving"), icon: "Puzzle" },
  { name: t("Berpikir Kritis", "Critical Thinking"), icon: "Brain" },
];

export const tools: { group: L; items: string[] }[] = [
  { group: t("Microsoft Office", "Microsoft Office"), items: ["Word", "Excel", "PowerPoint"] },
  { group: t("Google Workspace", "Google Workspace"), items: ["Gmail", "Calendar", "Drive", "Docs", "Meet"] },
  { group: t("Desain & Video", "Design & Video"), items: ["Canva", "CapCut"] },
  { group: t("AI Assistant", "AI Assistant"), items: ["Gemini"] },
];

export const languages = [
  { name: t("Bahasa Indonesia", "Indonesian"), level: t("Penutur asli", "Native") },
  { name: t("Bahasa Inggris", "English"), level: t("EPT 450 — UPN “Veteran” Jatim, 2026", "EPT 450 — UPN “Veteran” Jatim, 2026") },
];

// ---------------------------------------------------------------------------
// Work experience
// ---------------------------------------------------------------------------

export const experiences: Experience[] = [
  {
    org: "Portal JTV (JTV Rek)",
    role: t("Magang — Divisi Spesialis Media Berita & Media Sosial", "Intern — News Media & Social Media Specialist"),
    period: t("2025", "2025"),
    location: t("Surabaya & Sidoarjo", "Surabaya & Sidoarjo"),
    summary: t(
      "Bagian dari tim redaksi digital Portal JTV: dari perencanaan topik, wawancara narasumber, hingga ide konten media sosial.",
      "Part of Portal JTV's digital newsroom: from topic planning and source interviews to social media content ideas.",
    ),
    bullets: [
      t(
        "Merencanakan dan membuat **topik berita** yang dipublikasikan di **website Portal JTV**.",
        "Planned and produced **news topics** published on the **Portal JTV website**.",
      ),
      t(
        "Menghubungi **narasumber** dan menyiapkan perencanaan **wawancara** untuk produksi berita.",
        "Contacted **sources** and prepared **interview** plans for news production.",
      ),
      t(
        "Menyusun ide **content writing** untuk bacaan ringan di website Portal JTV.",
        "Developed **content writing** ideas for light reads on the Portal JTV website.",
      ),
      t(
        "Berkoordinasi lintas divisi untuk **ide konten media sosial**: info Kota Surabaya, berita viral, hingga fenomena.",
        "Coordinated across teams on **social media content ideas**: Surabaya city updates, viral news and trends.",
      ),
    ],
    results: [
      ph("periode magang, mis. Januari–April 2025", "internship period, e.g. January–April 2025"),
      ph("jumlah artikel/konten yang terbit", "number of articles/posts published"),
      ph("capaian terbaik, mis. views atau engagement konten", "best result, e.g. views or engagement"),
    ],
    logo: img("experience/jtv-logo.png", 225, 225, t("Logo JTV Rek", "JTV Rek logo")),
    gallery: [
      img("experience/jtv-sedekah-amal.jpg", 560, 315, t("Liputan acara sedekah amal", "Covering a charity event"), t("Liputan Sedekah Amal", "Charity event coverage")),
      img("experience/jtv-rumdis-wawali.jpg", 640, 360, t("Wawancara di rumah dinas Wakil Wali Kota Surabaya", "Interview at the Surabaya Deputy Mayor's residence"), t("Liputan Rumdis Wakil Wali Kota Surabaya", "Surabaya Deputy Mayor residence coverage")),
      img("experience/jtv-portal-article.jpg", 360, 643, t("Tangkapan layar artikel Portal JTV karya Vina", "Screenshot of Vina's Portal JTV article"), t("Produk Konten Berita JTV", "JTV news article")),
      img("experience/jtv-social-content.jpg", 324, 720, t("Konten video media sosial Portal JTV", "Portal JTV social media video content"), t("Produksi Konten Sosial Media", "Social media content production")),
    ],
    proof: {
      kicker: t("Artikel terbit", "Published article"),
      title: "Bank Indonesia Sosialisasikan QRIS di Kampung Ramadhan Sidoarjo",
      meta: t("Portal JTV · Ekbis · 21 Maret 2025 · oleh Vina Ayu Miranda", "Portal JTV · Business · 21 March 2025 · by Vina Ayu Miranda"),
      // href: "https://portaljtv.com/...",  // TODO: paste the article URL here
    },
  },
  {
    org: "Aula Media TV (AMTV)",
    role: t("On the Job Training (Program SMK)", "On-the-Job Training (Vocational School)"),
    period: t("16 Juli – 31 Oktober 2021", "16 July – 31 October 2021"),
    location: t("Surabaya", "Surabaya"),
    summary: t(
      "Praktik kerja industri di Aula Media TV dalam program pendidikan sistem ganda SMK Negeri 10 Surabaya — perkenalan pertama dengan industri media.",
      "Industry placement at Aula Media TV through SMK Negeri 10 Surabaya's dual-system education — her first step into the media industry.",
    ),
    bullets: [
      ph("tugas utama selama OJT di AMTV", "main responsibilities during the AMTV placement"),
    ],
    results: [],
    gallery: [
      img("certificates/amtv-ojt-2021.jpg", 560, 391, t("Sertifikat On the Job Training Aula Media TV", "Aula Media TV On-the-Job Training certificate")),
    ],
    badge: t("Predikat “Best of the Best”", "“Best of the Best” award"),
  },
];

// ---------------------------------------------------------------------------
// College activities
// ---------------------------------------------------------------------------

export const activities: Activity[] = [
  {
    id: "upntv",
    tab: t("UPN Televisi", "UPN Televisi"),
    org: t("UPN Televisi", "UPN Televisi"),
    role: t("Assistant Producer — KONGKOW (Nongkrong Bareng Komunitas)", "Assistant Producer — KONGKOW (Community Hangout Show)"),
    year: t("2022", "2022"),
    bullets: [
      t("Berkoordinasi dengan produser dalam perencanaan program kerja, termasuk menyusun **rundown acara**.", "Worked with the producer on program planning, including the **show rundown**."),
      t("Merevisi **breakdown** apabila terdapat kesalahan sebelum produksi.", "Revised the **breakdown** whenever errors appeared before production."),
      t("Berkoordinasi dengan **kru** yang memiliki jobdesk masing-masing.", "Coordinated a **crew** with distinct responsibilities."),
      t("Ikut serta dalam rangkaian kegiatan **komunitas peduli anak**.", "Joined a series of activities with a **child-welfare community**."),
    ],
    stories: [
      img("activity/kongkow-poster.jpg", 455, 560, t("Poster program KONGKOW UPN Televisi", "KONGKOW show poster, UPN Televisi")),
      img("activity/kongkow-credits.jpg", 453, 560, t("Kredit tim produksi KONGKOW dengan nama Vina sebagai Asisten Produser", "KONGKOW production credits listing Vina as Assistant Producer")),
      img("activity/upntv-crew.jpg", 800, 449, t("Foto bersama kru UPN Televisi", "UPN Televisi crew group photo")),
    ],
  },
  {
    id: "senja",
    tab: t("Persma · SENJA", "Persma · SENJA"),
    org: t("UK Pers Mahasiswa UPN “Veteran” Jatim", "Student Press Unit, UPN “Veteran” Jatim"),
    role: t("Panitia SENJA (Seni dan Jurnalistik) 2023", "Committee, SENJA (Art & Journalism) 2023"),
    year: t("2023", "2023"),
    bullets: [
      t("Menjadi panitia acara **seni dan jurnalistik** tahunan Pers Mahasiswa.", "Served on the committee of the student press's annual **art & journalism** event."),
      t("Menyelenggarakan **lomba** dan memperkenalkan karya tulis: puisi, pantun, dan poster.", "Ran **competitions** showcasing writing: poetry, pantun and posters."),
      t("Menghadirkan dosen Fakultas Arsitektur dan Desain sebagai **narasumber**.", "Brought in a lecturer from the Faculty of Architecture & Design as **guest speaker**."),
    ],
    stories: [
      img("activity/senja-crew.jpg", 640, 427, t("Panitia SENJA 2023 berfoto bersama", "SENJA 2023 committee photo")),
      img("activity/senja-booth.jpg", 800, 533, t("Suasana booth acara SENJA", "SENJA event booth")),
      img("activity/senja-team.jpg", 800, 450, t("Tim Pers Mahasiswa di acara SENJA", "Student press team at SENJA")),
      img("activity/senja-group.jpg", 560, 420, t("Foto bersama peserta SENJA", "Group photo with SENJA participants")),
    ],
  },
  {
    id: "bibinamu",
    tab: t("Host BIBINAMU", "BIBINAMU Host"),
    org: t("UK Pers Mahasiswa — Divisi Penelitian & Pengembangan", "Student Press — Research & Development Division"),
    role: t("Host Live Streaming — BIBINAMU (Bincang-Bincang Nambah Ilmu)", "Live-stream Host — BIBINAMU (Talks to Learn More)"),
    year: t("2024", "2024"),
    bullets: [
      t("Host **Instagram Live** @upn_news; tiap episode mengundang narasumber tentang dunia perkuliahan dan jurnalistik.", "Hosted **Instagram Live** on @upn_news; each episode featured a guest on campus life and journalism."),
      t("Memandu program bertema **edukasi dan karier** secara interaktif.", "Led interactive **education & career** themed sessions."),
      t("Memantau **interaksi dan jumlah penonton** selama siaran berlangsung.", "Monitored **viewer interaction and audience count** during each broadcast."),
    ],
    stories: [
      img("activity/bibinamu-eps01.jpg", 449, 800, t("Poster BIBINAMU episode 1: Sipaling Wartawan, Vina sebagai host", "BIBINAMU episode 1 poster with Vina as host")),
      img("activity/bibinamu-eps06.jpg", 449, 800, t("Poster BIBINAMU episode 6: Bikin Karya Riset Readable ala Infografis Persma", "BIBINAMU episode 6 poster on readable research infographics")),
    ],
  },
  {
    id: "infografis",
    tab: t("PJ Infografis", "Infographics Lead"),
    org: t("UK Pers Mahasiswa", "Student Press"),
    role: t("Penanggung Jawab Konten Infografis", "Infographic Content Lead"),
    year: t("2024", "2024"),
    bullets: [
      t("Melanjutkan program BIBINAMU dengan produksi **konten infografis** bersama koordinator.", "Followed BIBINAMU with **infographic content** production alongside the coordinator."),
      t("**Mentoring** adik tingkat dalam menulis, analisis data, dan berpikir kritis terhadap isu di media sosial.", "**Mentored** junior members in writing, data analysis and critical thinking on social media issues."),
      t("Memeriksa **akurasi data, fakta,** dan kelayakan narasi visual sebelum dipublikasikan.", "Checked **data accuracy, facts** and visual narrative quality before publishing."),
    ],
    stories: [
      img("activity/infografis-efek-pemilu.jpg", 383, 480, t("Infografis Efek Pemilu 2024 terhadap Literasi Politik Mahasiswa UPNVJT", "Infographic: 2024 election effect on student political literacy")),
      img("activity/infografis-survei.jpg", 450, 800, t("Poster survei infografis literasi politik", "Political literacy survey infographic poster")),
      img("activity/infografis-caption.jpg", 422, 480, t("Caption infografis di Instagram @upn_news", "Infographic caption on Instagram @upn_news")),
    ],
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  {
    variant: "speaker",
    kicker: t("Pemateri · 2024", "Speaker · 2024"),
    title: t("Sosialisasi Literasi Digital", "Digital Literacy Workshop"),
    venue: t("SMA Negeri 1 Gedangan, Sidoarjo", "SMA Negeri 1 Gedangan, Sidoarjo"),
    bullets: [
      t("Merancang materi interaktif tentang etika bermedia sosial, verifikasi informasi, dan privasi digital.", "Designed interactive material on social media ethics, information verification and digital privacy."),
      t("Memandu tanya jawab dan studi kasus untuk melatih daya kritis siswa terhadap isu media sosial.", "Led Q&A and case studies to sharpen students' critical thinking on social media issues."),
      t("Memberi reward bagi siswa yang mengulas kembali materi.", "Rewarded students who recapped the material."),
    ],
    result: ph("jumlah siswa peserta", "number of student participants"),
    image: img("projects/literasi-group.jpg", 560, 420, t("Vina bersama siswa SMA Negeri 1 Gedangan", "Vina with SMA Negeri 1 Gedangan students")),
  },
  {
    variant: "podcast",
    kicker: t("Host Podcast · 2024", "Podcast Host · 2024"),
    title: t("Podcast Manajemen Humas: Keluarga Harmonis dalam Perspektif Keislaman", "PR Management Podcast: Harmonious Families from an Islamic Perspective"),
    venue: t(
      "Narasumber: Ibu Soffy Balgies, M.Psi., Psikolog (Dosen Fakultas Psikologi dan Kesehatan UIN Sunan Ampel)",
      "Guest: Soffy Balgies, M.Psi., Psychologist (Lecturer, Faculty of Psychology & Health, UIN Sunan Ampel)",
    ),
    bullets: [
      t("Narahubung narasumber dan memberi briefing sebelum shooting.", "Liaised with the guest and ran the pre-shoot briefing."),
      t("Menyusun alur wawancara yang menjembatani sudut pandang Gen Z, psikologi klinis, dan nilai keislaman.", "Built an interview flow bridging Gen Z views, clinical psychology and Islamic values."),
      t("Memandu siaran secara hangat dan profesional agar solusi terasa praktis dan relatable.", "Hosted warmly and professionally so the advice felt practical and relatable."),
    ],
    result: ph("link YouTube/Spotify podcast atau jumlah views", "podcast YouTube/Spotify link or view count"),
    image: img("projects/podcast-set.jpg", 640, 351, t("Vina memandu podcast bersama psikolog", "Vina hosting the podcast with a psychologist")),
  },
  {
    variant: "trainer",
    kicker: t("Pemateri · 2025", "Trainer · 2025"),
    title: t("Pelatihan Dasar Microsoft Word", "Microsoft Word Basics Training"),
    venue: t("SD Negeri Semambung, Sidoarjo", "SD Negeri Semambung, Sidoarjo"),
    bullets: [
      t("Mengajarkan fungsi dasar Microsoft Word: mengetik, mengatur font, menyisipkan gambar, dan menyimpan dokumen.", "Taught Microsoft Word basics: typing, fonts, inserting images and saving files."),
      t("Mendampingi siswa langsung saat praktik di laptop agar setiap peserta paham.", "Guided students hands-on at their laptops so every participant kept up."),
      t("Memberi reward bagi peserta yang mengulas kembali materi.", "Rewarded participants who recapped the lesson."),
    ],
    result: ph("jumlah siswa peserta", "number of student participants"),
    image: img("projects/word-practice.jpg", 560, 420, t("Vina mendampingi siswa SD praktik Microsoft Word", "Vina guiding elementary students in Microsoft Word")),
  },
];

export const publications: Publication[] = [
  {
    index: "SINTA 3",
    title:
      "Selective Partner Criteria Disclosure in Post Divorce Family Communication: Pengungkapan Kriteria Pemilihan Pasangan dalam Komunikasi Keluarga Pasca Perceraian",
    journal: t("Academia Open · Vol. 11", "Academia Open · Vol. 11"),
    year: "2026",
    note: t("Artikel hasil skripsi", "Thesis-based article"),
    href: "https://doi.org/10.21070/acopen.11.2026.14696",
    cover: img("publications/sinta3-academia-open.jpg", 440, 640, t("Halaman pertama artikel jurnal Academia Open", "First page of the Academia Open article")),
  },
  {
    index: "SINTA 5",
    title: "Kinerja Humas Aula Media Group dalam Meningkatkan Kesadaran Masyarakat di Tengah Persaingan Media Lain",
    journal: t("Terindeks Garuda Kemdiktisaintek", "Indexed in Garuda (Kemdiktisaintek)"),
    year: "2025",
    note: t("Riset kehumasan media", "Media public relations research"),
    href: "https://garuda.kemdiktisaintek.go.id/documents/detail/5069712",
    cover: img("publications/sinta5-aula-media.jpg", 414, 602, t("Halaman pertama artikel tentang Humas Aula Media Group", "First page of the Aula Media Group PR article")),
  },
];

// ---------------------------------------------------------------------------
// Certificates
// ---------------------------------------------------------------------------

export const certificates: Certificate[] = [
  {
    title: t("Magang Portal JTV", "Portal JTV Internship"),
    issuer: t("JTV — PT Jawapos Media Televisi", "JTV — PT Jawapos Media Televisi"),
    year: "2025",
    image: img("certificates/magang-portal-jtv-2025.jpg", 480, 332, t("Sertifikat magang Portal JTV", "Portal JTV internship certificate")),
  },
  {
    title: t("Pelantikan Wartawan 2024", "Journalist Inauguration 2024"),
    issuer: t("UPN News — Pers Mahasiswa", "UPN News — Student Press"),
    year: "2024",
    detail: t("Sebagai pengurus", "As a board member"),
    image: img("certificates/pelantikan-wartawan-2024.jpg", 560, 396, t("Sertifikat Pelantikan Wartawan 2024", "Journalist Inauguration 2024 certificate")),
  },
  {
    title: t("Staf Penelitian & Pengembangan", "Research & Development Staff"),
    issuer: t("UPN News — Pers Mahasiswa", "UPN News — Student Press"),
    year: "2025",
    image: img("certificates/staf-penelitian-2025.jpg", 480, 339, t("Sertifikat staf penelitian UPN News", "UPN News research staff certificate")),
  },
  {
    title: t("Communication Xperience 2026", "Communication Xperience 2026"),
    issuer: t("Magister Ilmu Komunikasi — konferensi “SEAnergy”", "Master of Communication Science — “SEAnergy” conference"),
    year: "2026",
    detail: t("Surabaya, 17 Juni 2026", "Surabaya, 17 June 2026"),
    image: img("certificates/communication-xperience-2026.jpg", 560, 404, t("Sertifikat Communication Xperience 2026", "Communication Xperience 2026 certificate")),
  },
  {
    title: t("English Proficiency Test", "English Proficiency Test"),
    issuer: t("UPA Bahasa UPN “Veteran” Jawa Timur", "UPN “Veteran” Jawa Timur Language Center"),
    year: "2026",
    detail: t("Skor 450", "Score 450"),
    image: img("certificates/ept-2026.jpg", 560, 432, t("Sertifikat English Proficiency Test skor 450", "English Proficiency Test certificate, score 450")),
  },
  {
    title: t("On the Job Training — Aula Media TV", "On-the-Job Training — Aula Media TV"),
    issuer: t("Aula Media Group", "Aula Media Group"),
    year: "2021",
    detail: t("Predikat Best of the Best", "Best of the Best award"),
    image: img("certificates/amtv-ojt-2021.jpg", 560, 391, t("Sertifikat On the Job Training Aula Media TV", "Aula Media TV On-the-Job Training certificate")),
  },
];

export const contactImage = img(
  "contact/vina-whiteboard.jpg",
  800,
  451,
  t("Vina tersenyum di depan papan tulis", "Vina smiling in front of a whiteboard"),
);
