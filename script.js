/* =========================================================
   Portfolio — interactions & bilingual copy (ID default, EN toggle)
   ========================================================= */
const I18N = {
  id: {
    brand_role: 'HR & Admin Finance · Front End Developer',
    nav_work: 'Karya', nav_services: 'Layanan', nav_about: 'Tentang',
    nav_experience: 'Pengalaman', nav_contact: 'Kontak', nav_certs: 'Sertifikasi',
    btn_cv: 'Unduh CV',
    hero_eyebrow: 'Portofolio 2026 · Jimbaran, Bali',
    hero_jump: 'Mulai dari karya',
    hero_role: 'HR & Admin Finance — Front End Developer',
    hero_desc: 'Saya menjaga dua sisi tetap rapi: administrasi SDM dan keuangan yang akurat, dan antarmuka web yang enak dipakai. Sarjana Sistem Informasi, IPK 3,68 (Cumlaude).',
    hero_cta1: 'Lihat karya', hero_cta2: 'Unduh CV (PDF)',
    hero_note: 'Terbuka untuk posisi penuh waktu dan proyek freelance.',
    sec_work_num: '01', sec_work_label: 'Karya terpilih',
    work_title: 'Karya terpilih',
    work_lede: 'Tiga proyek yang paling saya banggakan, lalu sisanya. Semuanya bisa dibuka langsung, dan kodenya terbuka di GitHub.',
    case1_meta: 'Aplikasi web · React SPA · Bahasa Indonesia',
    case1_desc: 'Pusat kebugaran dengan pendaftaran membership, tap-in RFID, katalog fasilitas, dan kalkulator BMI. Alur daftar dipangkas supaya anggota tidak menunggu di kasir.',
    case2_meta: 'Alat keuangan · Vanilla JavaScript · Bahasa Indonesia',
    case2_desc: 'Membuat faktur resmi, nota thermal 80 mm, dan kwitansi dalam satu halaman, dengan pratinjau langsung, pajak otomatis, dan ekspor PDF.',
    case3_meta: 'Alat analitik · JavaScript · Bahasa Indonesia',
    case3_desc: 'Menghitung biaya admin, komisi, dan laba bersih untuk Shopee, Tokopedia, TikTok Shop, dan Lazada, supaya harga jual tidak salah hitung.',
    btn_live: 'Buka situs', btn_code: 'Kode',
    more_title: 'Karya lain', more_all: 'Semua repo di GitHub',
    more_calc: 'Kalkulator', more_nav: 'Navigasi', more_dark: 'Tema',
    sec_svc_num: '02', sec_svc_label: 'Yang saya kerjakan',
    svc_title: 'Yang bisa saya bantu',
    svc1_title: 'Administrasi SDM',
    svc1_desc: 'Rekrutmen, data karyawan, absensi, PKWT, dan dokumen kerja yang rapi serta siap diperiksa.',
    svc2_title: 'Admin Keuangan',
    svc2_desc: 'Rekap omzet harian dari Shopee, Tokopedia, TikTok Shop, dan Lazada, sampai laporan bulanan di Excel.',
    svc3_title: 'Front End Development',
    svc3_desc: 'Website responsif dengan HTML, CSS, JavaScript, Tailwind, React, dan Laravel.',
    svc4_title: 'Alat web internal',
    svc4_desc: 'Alat kecil yang menghemat jam kerja: invoice, rekap, kalkulator HPP, dan dashboard.',
    svc_cta: 'Butuh salah satunya? Kirim pesan',
    sec_about_num: '03', sec_about_label: 'Tentang',
    about_title: 'Halo, saya Agung.',
    about_p1: 'Saya bekerja di persimpangan dua dunia: administrasi bisnis dan pengembangan web.',
    about_p2: 'Sehari-hari saya mengurus rekrutmen, data karyawan, absensi, dan penagihan di PT Arfadia Digital Indonesia, sambil membangun alat internal yang membuat pekerjaan itu lebih cepat.',
    about_p3: 'Sebelumnya saya menyusun laporan omzet empat cabang toko online, mendampingi lebih dari 50 mitra di Amartha, dan membangun sistem pendukung keputusan gizi balita untuk Posyandu. Ujungnya sama: membuat data yang berantakan jadi keputusan yang bisa dipakai.',
    about_pull: 'Saya suka halaman yang tenang: ruang kosong yang cukup, tipografi yang jelas, dan tidak ada tombol yang membingungkan.',
    fact_role_k: 'Peran', fact_role_v: 'HR & Admin Finance, Front End Developer',
    fact_loc_k: 'Domisili', fact_edu_k: 'Pendidikan',
    fact_edu_v: 'S1 Sistem Informasi, UPI YPTK Padang — IPK 3,68 (Cumlaude)',
    fact_lang_k: 'Bahasa', fact_lang_v: 'Indonesia, Inggris',
    sec_exp_num: '04', sec_exp_label: 'Pengalaman',
    exp_title: 'Riwayat kerja',
    exp_lede: 'Lima tahun terakhir, dari administrasi SDM sampai pengembangan sistem.',
    now: 'sekarang',
    badge_hr: 'HR & Finance', badge_ops: 'HR & Ops', badge_fin: 'Keuangan', badge_bp: 'Kemitraan', badge_it: 'Sistem',
    exp1_b1: 'Menjalankan rekrutmen: mengundang kandidat, mendampingi interview bersama user, dan mendokumentasikan hasilnya.',
    exp1_b2: 'Melakukan perhitungan gaji karyawan dan mengelola data kehadiran serta data karyawan.',
    exp1_b3: 'Merekap PKWT, memeriksa kontrak kerja, dan menangani pembuatan serta penagihan invoice.',
    exp1_b4: 'Membangun web tools internal untuk mempermudah pekerjaan HR dan keuangan.',
    exp1_b5: 'Berhasil merekrut anak magang dari luar negeri.',
    exp2_b1: 'Mengelola dan merekap seluruh berkas karyawan aktif, termasuk pembaruan data personal.',
    exp2_b2: 'Merekap data pelamar lewat aplikasi lowongan kerja, termasuk screening awal.',
    exp2_b3: 'Menyusun jadwal interview, merekap absensi, dan menghitung jam lembur karyawan.',
    exp3_role: 'Admin Keuangan (Freelance)', exp3_org: 'Freelance',
    exp3_b1: 'Membuat laporan mingguan omzet Shopee, Tokopedia, TikTok Shop, dan Lazada untuk 4 cabang.',
    exp3_b2: 'Menginput data penjualan per produk di keempat platform menggunakan Excel.',
    exp3_b3: 'Menyusun laporan bulanan total omzet dan jumlah produk terjual per cabang.',
    exp4_b1: 'Mendampingi dan melayani lebih dari 50 mitra setiap hari.',
    exp4_b2: 'Berhasil merekrut lebih dari 100 mitra baru selama masa kerja.',
    exp4_b3: 'Terlibat dalam evaluasi kinerja mitra dan negosiasi kesepakatan yang saling menguntungkan.',
    exp5_role: 'Pengembang Sistem Pendukung Keputusan',
    exp5_b1: 'Membangun sistem pendukung keputusan gizi balita berbasis web.',
    exp5_b2: 'Mengelola data wali balita dan data balita: nama, umur, jenis kelamin, berat, dan tinggi badan.',
    sec_cert_num: '05', sec_cert_label: 'Kredensial',
    cert_title: 'Sertifikasi & ijazah',
    cert_tag_verified: 'Terverifikasi', cert_tag_certified: 'Tersertifikasi', cert_tag_cumlaude: 'Cumlaude',
    cert1_desc: 'Pelatihan intensif arsitektur MVC, PHP & Laravel, relasi database MySQL, dan RESTful API.',
    cert2_desc: 'Dasar software engineering, computational thinking, alur kerja aplikasi web, dan algoritma.',
    cert3_title: 'S1 Sistem Informasi (S.Kom)',
    cert3_desc: 'Lulus dengan IPK 3,68 (Cumlaude), penerima Beasiswa Prestasi, dan Juara Kelas semester 6, 2, dan 5.',
    cert_open: 'Buka sertifikat', cert_open_ijazah: 'Buka ijazah',
    sec_contact_num: '06', sec_contact_label: 'Kontak',
    contact_title: 'Mari bicara.',
    contact_desc: 'Terbuka untuk posisi penuh waktu di HR, finance, atau web development, dan untuk proyek freelance. Balasan biasanya di hari yang sama.',
    contact_loc_k: 'Lokasi', contact_avail_k: 'Ketersediaan',
    contact_avail_v: 'Penuh waktu & freelance', contact_social_k: 'Jejaring',
    foot_note: 'Dibuat sendiri dengan HTML, CSS, dan JavaScript.',
    foot_top: 'Kembali ke atas'
  },
  en: {
    brand_role: 'HR & Finance Admin · Front End Developer',
    nav_work: 'Work', nav_services: 'Services', nav_about: 'About',
    nav_experience: 'Experience', nav_contact: 'Contact', nav_certs: 'Credentials',
    btn_cv: 'Download CV',
    hero_eyebrow: 'Portfolio 2026 · Jimbaran, Bali',
    hero_jump: 'Start with the work',
    hero_role: 'HR & Finance Admin — Front End Developer',
    hero_desc: 'I keep two sides in order: HR and finance administration that stays accurate, and web interfaces that are easy to use. Information Systems graduate, GPA 3.68 (Cum Laude).',
    hero_cta1: 'See the work', hero_cta2: 'Download CV (PDF)',
    hero_note: 'Open to full-time roles and freelance projects.',
    sec_work_num: '01', sec_work_label: 'Selected work',
    work_title: 'Selected work',
    work_lede: 'Three projects I am proudest of, then the rest. All of them open live, and the code is public on GitHub.',
    case1_meta: 'Web app · React SPA · Bahasa Indonesia',
    case1_desc: 'A gym platform with membership sign-up, RFID check-in, a facility catalogue and a BMI calculator. The sign-up flow is trimmed so members do not queue at the counter.',
    case2_meta: 'Finance tool · Vanilla JavaScript · Bahasa Indonesia',
    case2_desc: 'Builds formal invoices, 80 mm thermal receipts and cash notes on one page, with live preview, automatic tax and PDF export.',
    case3_meta: 'Analytics tool · JavaScript · Bahasa Indonesia',
    case3_desc: 'Calculates admin fees, commission and net profit for Shopee, Tokopedia, TikTok Shop and Lazada, so a selling price is never guessed.',
    btn_live: 'Visit site', btn_code: 'Code',
    more_title: 'More work', more_all: 'All repos on GitHub',
    more_calc: 'Calculator', more_nav: 'Navbar', more_dark: 'Theme',
    sec_svc_num: '02', sec_svc_label: 'What I do',
    svc_title: 'What I can help with',
    svc1_title: 'HR administration',
    svc1_desc: 'Recruitment, employee data, attendance, fixed-term contracts and paperwork that is tidy and ready for review.',
    svc2_title: 'Finance admin',
    svc2_desc: 'Daily revenue recaps from Shopee, Tokopedia, TikTok Shop and Lazada, through to monthly reports in Excel.',
    svc3_title: 'Front end development',
    svc3_desc: 'Responsive websites with HTML, CSS, JavaScript, Tailwind, React and Laravel.',
    svc4_title: 'Internal web tools',
    svc4_desc: 'Small tools that save hours: invoices, recaps, cost calculators and dashboards.',
    svc_cta: 'Need one of these? Send a message',
    sec_about_num: '03', sec_about_label: 'About',
    about_title: 'Hi, I am Agung.',
    about_p1: 'I work where two worlds meet: business administration and web development.',
    about_p2: 'Day to day I handle recruitment, employee data, attendance and billing at PT Arfadia Digital Indonesia, while building the internal tools that make that work faster.',
    about_p3: 'Before that I compiled revenue reports for four online store branches, supported more than 50 partners at Amartha, and built a web decision-support system for toddler nutrition at a community health post. The goal is the same: turn messy data into decisions people can use.',
    about_pull: 'I like a calm page: enough white space, clear typography, and no button that makes you guess.',
    fact_role_k: 'Role', fact_role_v: 'HR & Finance Admin, Front End Developer',
    fact_loc_k: 'Based in', fact_edu_k: 'Education',
    fact_edu_v: 'B.Comp in Information Systems, UPI YPTK Padang — GPA 3.68 (Cum Laude)',
    fact_lang_k: 'Languages', fact_lang_v: 'Indonesian, English',
    sec_exp_num: '04', sec_exp_label: 'Experience',
    exp_title: 'Work history',
    exp_lede: 'The last five years, from HR administration to building systems.',
    now: 'present',
    badge_hr: 'HR & Finance', badge_ops: 'HR & Ops', badge_fin: 'Finance', badge_bp: 'Partnership', badge_it: 'Systems',
    exp1_b1: 'Runs recruitment: inviting candidates, joining interviews with the hiring user, and documenting the outcome.',
    exp1_b2: 'Handles employee payroll calculation and manages attendance and employee data.',
    exp1_b3: 'Recaps fixed-term contracts, reviews employment agreements, and handles invoicing and billing.',
    exp1_b4: 'Builds internal web tools that make HR and finance work easier.',
    exp1_b5: 'Successfully recruited an intern from abroad.',
    exp2_b1: 'Managed and recapped the files of all active employees, including personal data updates.',
    exp2_b2: 'Recapped applicant data from the job portal, including initial screening.',
    exp2_b3: 'Arranged interview schedules, recapped attendance and calculated overtime hours.',
    exp3_role: 'Finance Admin (Freelance)', exp3_org: 'Freelance',
    exp3_b1: 'Produced weekly revenue reports for Shopee, Tokopedia, TikTok Shop and Lazada across 4 branches.',
    exp3_b2: 'Entered per-product sales data on all four platforms in Excel.',
    exp3_b3: 'Compiled monthly reports of total revenue and units sold per branch.',
    exp4_b1: 'Supported and served more than 50 partners every day.',
    exp4_b2: 'Recruited more than 100 new partners during the role.',
    exp4_b3: 'Took part in partner performance reviews and negotiated agreements that worked for both sides.',
    exp5_role: 'Decision Support System Developer',
    exp5_b1: 'Built a web-based decision support system for toddler nutrition.',
    exp5_b2: 'Managed guardian and child data: name, age, sex, weight and height.',
    sec_cert_num: '05', sec_cert_label: 'Credentials',
    cert_title: 'Certifications & degree',
    cert_tag_verified: 'Verified', cert_tag_certified: 'Certified', cert_tag_cumlaude: 'Cum Laude',
    cert1_desc: 'Intensive training in MVC architecture, PHP & Laravel, MySQL relations and RESTful APIs.',
    cert2_desc: 'Software engineering fundamentals, computational thinking, web app workflow and algorithms.',
    cert3_title: 'B.Comp in Information Systems',
    cert3_desc: 'Graduated with a 3.68 GPA (Cum Laude), merit scholarship recipient, and top of class in semesters 6, 2 and 5.',
    cert_open: 'Open certificate', cert_open_ijazah: 'Open degree',
    sec_contact_num: '06', sec_contact_label: 'Contact',
    contact_title: 'Let\u2019s talk.',
    contact_desc: 'Open to full-time roles in HR, finance or web development, and to freelance projects. I usually reply the same day.',
    contact_loc_k: 'Location', contact_avail_k: 'Availability',
    contact_avail_v: 'Full-time & freelance', contact_social_k: 'Elsewhere',
    foot_note: 'Built by hand with HTML, CSS and JavaScript.',
    foot_top: 'Back to top'
  }
};

const nodes = document.querySelectorAll('[data-i18n]');
function applyLang(lang) {
  const dict = I18N[lang] || I18N.id;
  nodes.forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.documentElement.lang = lang;
  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.setAttribute('data-lang', lang);
  try { localStorage.setItem('preferred_lang', lang); } catch (e) {}
}

let currentLang = 'id';
try {
  const param = new URLSearchParams(window.location.search).get('lang');
  const saved = localStorage.getItem('preferred_lang');
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'id';
  currentLang = (param === 'en' || param === 'id') ? param : (saved || (nav.toLowerCase().startsWith('id') ? 'id' : 'en'));
} catch (e) {}
applyLang(currentLang);

document.getElementById('langBtn')?.addEventListener('click', () => {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  applyLang(currentLang);
});

/* ---------- Topbar on scroll ---------- */
const topbar = document.getElementById('topbar');
const onScroll = () => {
  if (window.scrollY > 24) topbar.classList.add('scrolled');
  else topbar.classList.remove('scrolled');
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Mobile menu ---------- */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
function closeMenu() {
  document.body.classList.remove('menu-open');
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
}
burger?.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  document.body.classList.toggle('menu-open', open);
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
});
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ---------- Year ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
