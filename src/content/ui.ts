import type { L } from "./types";

const t = (id: string, en: string): L => ({ id, en });

/** Navigation entries. `id` must match the section element id. */
export const nav: { id: string; label: L }[] = [
  { id: "about", label: t("Tentang", "About Me") },
  { id: "education", label: t("Pendidikan", "Education") },
  { id: "skills", label: t("Keahlian", "Skills & Tools") },
  { id: "experience", label: t("Pengalaman", "Experience") },
  { id: "activities", label: t("Organisasi", "College Activity") },
  { id: "projects", label: t("Proyek", "Projects") },
  { id: "certificates", label: t("Sertifikat", "Certificates") },
  { id: "contact", label: t("Kontak", "Contact") },
];

/** Interface strings (headings, buttons, labels). */
export const ui = {
  skipToContent: t("Lewati ke konten", "Skip to content"),
  menu: t("Menu", "Menu"),
  closeMenu: t("Tutup menu", "Close menu"),
  switchLanguage: t("Switch to English", "Ganti ke Bahasa Indonesia"),
  close: t("Tutup", "Close"),

  heroKicker: t("Portofolio", "Portfolio"),
  heroCtaWork: t("Lihat karya", "See my work"),
  heroCtaCv: t("Unduh CV", "Download CV"),
  heroCtaContact: t("Hubungi saya", "Get in touch"),
  heroScroll: t("Gulir", "Scroll"),
  lookingFor: t("Melamar sebagai", "Applying for"),

  aboutKicker: t("Tentang Saya", "About Me"),
  aboutTitle: t("Profil singkat", "In brief"),
  strengthsTitle: t("Tiga kekuatan utama", "Three core strengths"),
  factsTitle: t("Fakta kunci", "Key facts"),

  roleKicker: t("Role Fit", "Role Fit"),
  roleTitle: t("Kenapa Vina cocok untuk tim Anda", "Why Vina fits your team"),
  roleIntro: t(
    "Setiap posisi yang dituju dipetakan ke bukti nyata dari pengalaman Vina.",
    "Each target role is mapped to real evidence from Vina's experience.",
  ),
  desk: t("Desk", "Desk"),
  evidence: t("Bukti", "Evidence"),

  eduKicker: t("Pendidikan", "Education"),
  eduTitle: t("Latar akademik", "Academic background"),
  gpa: t("IPK", "GPA"),
  readThesis: t("Baca artikel skripsi", "Read the thesis article"),
  previousEdu: t("Sebelumnya", "Previously"),

  skillsKicker: t("Keahlian & Tools", "Skills & Toolset"),
  skillsTitle: t("Kotak peralatan redaksi", "Newsroom toolkit"),
  hardSkills: t("Hard skill", "Hard skills"),
  softSkills: t("Soft skill", "Soft skills"),
  software: t("Software", "Software"),
  languages: t("Bahasa", "Languages"),
  usedIn: t("Dipakai di", "Used in"),
  cvTitle: t("Curriculum Vitae", "Curriculum Vitae"),
  cvBody: t("Pindai QR atau klik tombol untuk melihat CV lengkap.", "Scan the QR code or click the button to view the full CV."),

  expKicker: t("Pengalaman Kerja", "Work Experience"),
  expTitle: t("Dari lapangan ke layar", "From the field to the screen"),
  live: t("Liputan", "Reporting"),
  results: t("Hasil & dampak", "Results & impact"),
  coverage: t("Dokumentasi liputan", "Coverage gallery"),
  openImage: t("Perbesar gambar", "Enlarge image"),

  actKicker: t("Kegiatan Kampus", "College Activity"),
  actTitle: t("Di balik layar & di depan kamera", "Behind the scenes & on camera"),
  onAir: t("On Air", "On Air"),
  prevStory: t("Sebelumnya", "Previous"),
  nextStory: t("Berikutnya", "Next"),
  pauseStory: t("Jeda", "Pause"),
  playStory: t("Putar", "Play"),

  projKicker: t("Proyek", "Projects"),
  projTitle: t("Cerita yang saya bawakan", "Stories I've told"),
  pubKicker: t("Publikasi", "Publications"),
  pubTitle: t("Jurnal terakreditasi SINTA", "SINTA-accredited journals"),
  readArticle: t("Baca artikel", "Read the article"),
  result: t("Hasil", "Result"),

  certKicker: t("Sertifikat", "Certificates"),
  certTitle: t("Kredensial", "Credentials"),

  contactKicker: t("Kontak", "Contact"),
  thankYou: t("Terima Kasih", "Thank You"),
  letsConnect: t("Let's Connect", "Let's Connect"),
  contactBody: t(
    "Sedang mencari Social Media Specialist, Jurnalis, Copywriter, Content Writer, atau staf Humas? Mari berbincang.",
    "Looking for a Social Media Specialist, Journalist, Copywriter, Content Writer or PR officer? Let's talk.",
  ),
  emailMe: t("Kirim email", "Send an email"),
  chatWa: t("Chat WhatsApp", "Chat on WhatsApp"),
  backToTop: t("Kembali ke atas", "Back to top"),
  footer: t("Portofolio Vina Ayu Miranda", "Vina Ayu Miranda's portfolio"),
};
