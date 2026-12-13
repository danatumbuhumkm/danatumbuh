// 1. HELPER UTAMA
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const money = n => "Rp " + new Intl.NumberFormat("id-ID").format(n);

// 2. DATA ILUSTRASI UMKM, AKTIVITAS, TARGET TUMBUH, & 5 ARTIKEL FINANSIAL
const businesses = [
  { name: "Kedai Kopi Senja", type: "Kuliner", icon: "☕", risk: "Rendah", target: 12000000, raised: 8400000, returnRate: 0.12, returnText: "12%*", duration: "6 bulan", desc: "Pengembangan kedai kopi lokal dan pembelian mesin seduh espresso." },
  { name: "Roti Rumah Ibu", type: "Kuliner", icon: "🥐", risk: "Menengah", target: 8000000, raised: 5200000, returnRate: 0.11, returnText: "11%*", duration: "5 bulan", desc: "Penambahan kapasitas oven dan produksi roti rumahan harian." },
  { name: "Batik Nusa", type: "Fashion", icon: "🧵", risk: "Rendah", target: 15000000, raised: 9750000, returnRate: 0.13, returnText: "13%*", duration: "8 bulan", desc: "Pengadaan bahan kain premium dan pengembangan motif batik modern." },
  { name: "Toko Sembako Jaya", type: "Perdagangan", icon: "🛒", risk: "Menengah", target: 10000000, raised: 4300000, returnRate: 0.10, returnText: "10%*", duration: "6 bulan", desc: "Penambahan stok kebutuhan pokok harian menjelang musim ramai." },
  { name: "Sayur Segar Kita", type: "Pertanian", icon: "🥬", risk: "Rendah", target: 9000000, raised: 7200000, returnRate: 0.12, returnText: "12%*", duration: "4 bulan", desc: "Distribusi sayur hidroponik dan organik segar dari petani sekitar." },
  { name: "Kriya Kayu", type: "Kerajinan", icon: "🪵", risk: "Menengah", target: 18000000, raised: 6300000, returnRate: 0.14, returnText: "14%*", duration: "9 bulan", desc: "Pembelian peralatan produksi furnitur dan kerajinan kayu ekspor." }
];

const activities = [
  { name: "Pendanaan Kedai Kopi Senja", date: "12 Des 2026", amount: "- Rp 2.000.000", status: "Berhasil" },
  { name: "Imbal hasil diterima", date: "10 Des 2026", amount: "+ Rp 125.000", status: "Berhasil" },
  { name: "Pendanaan Batik Nusa", date: "08 Des 2026", amount: "- Rp 1.500.000", status: "Berhasil" },
  { name: "Verifikasi data akun", date: "07 Des 2026", amount: "—", status: "Proses" },
  { name: "Top up saldo", date: "05 Des 2026", amount: "+ Rp 3.000.000", status: "Berhasil" },
  { name: "Pendanaan Toko Sembako Jaya", date: "03 Des 2026", amount: "- Rp 1.000.000", status: "Proses" }
];

// Data Target Tumbuh
const growthGoals = [
  {
    id: 1,
    icon: "🌱",
    title: "Portofolio Produktif 12 Juta",
    target: 12000000,
    current: 8500000,
    deadline: "Maret 2027",
    note: "Alokasi rutin bulanan ke UMKM sektor kuliner dan pertanian dengan profil risiko rendah."
  },
  {
    id: 2,
    icon: "🛡️",
    title: "Akumulasi Imbal Hasil 1 Juta",
    target: 1000000,
    current: 350000,
    deadline: "Agustus 2027",
    note: "Menggulung kembali (reinvest) imbal hasil bulanan agar efek compounding bekerja optimal."
  },
  {
    id: 3,
    icon: "🏪",
    title: "Dukung 5 UMKM Lokal Berbeda",
    target: 10000000,
    current: 6000000,
    deadline: "Mei 2027",
    note: "Diversifikasi maksimal Rp 2 juta per usaha agar risiko tetap terjaga dan merata."
  }
];

// Data 5 Artikel Belajar Finansial
const financialArticles = [
  {
    id: 1,
    emoji: "⚖️",
    category: "Dasar Pendanaan",
    readTime: "4 menit baca",
    title: "Memahami Profil Risiko UMKM Sebelum Mendanai",
    summary: "Pelajari cara membaca skor kelayakan usaha, arus kas, dan perbedaan tingkat risiko rendah hingga menengah agar keputusan pendanaan lebih terukur.",
    content: `
      <p>Dalam ekosistem pendanaan produktif (P2P lending), setiap pelaku UMKM memiliki karakter arus kas dan tingkat risiko yang berbeda. Memahami profil risiko sejak awal membantu kamu menyesuaikan ekspektasi imbal hasil dengan kenyamanan finansialmu.</p>
      <h4>1. Mengenal Kategori Risiko</h4>
      <ul>
        <li><strong>Risiko Rendah:</strong> Umumnya dimiliki oleh usaha yang sudah berjalan lebih dari 2 tahun, memiliki catatan penjualan stabil, serta rasio utang terhadap omzet yang sehat.</li>
        <li><strong>Risiko Menengah:</strong> Biasanya merupakan usaha yang sedang melakukan ekspansi kapasitas produksi atau membutuhkan modal musiman dengan potensi imbal hasil lebih kompetitif.</li>
      </ul>
      <h4>2. Hal yang Wajib Diperiksa di Marketplace</h4>
      <ul>
        <li>Perhatikan <strong>tujuan penggunaan dana</strong> — pastikan dana dipakai untuk kebutuhan produktif (alat produksi, stok bahan baku), bukan konsumsi.</li>
        <li>Sesuaikan <strong>tenor pendanaan</strong> dengan rencana kebutuhan likuiditas pribadimu.</li>
      </ul>
      <div class="reader-takeaway"><strong>Inti Pembelajaran:</strong> Imbal hasil yang lebih tinggi selalu berbanding lurus dengan tingkat risiko. Mulailah dari profil risiko rendah untuk membangun ritme pendanaan yang nyaman.</div>
    `
  },
  {
    id: 2,
    emoji: "🧺",
    category: "Manajemen Risiko",
    readTime: "3 menit baca",
    title: "Strategi Diversifikasi: Jangan Taruh Dana di Satu Keranjang",
    summary: "Bagaimana membagi Rp 5 juta ke dalam 5 UMKM berbeda dapat menekan risiko keterlambatan bayar secara signifikan.",
    content: `
      <p>Salah satu kesalahan paling umum bagi pemberi dana pemula adalah menempatkan seluruh modal pada satu proyek usaha saja karena tergiur angka imbal hasil tertinggi.</p>
      <h4>Mengapa Diversifikasi Penting?</h4>
      <p>Jika kamu menempatkan Rp 5.000.000 pada satu UMKM dan usaha tersebut mengalami kendala operasional, maka 100% danamu terdampak. Namun, jika dana tersebut dibagi rata Rp 1.000.000 ke lima UMKM berbeda lintas sektor (kuliner, perdagangan, pertanian, fashion), kinerja empat usaha lainnya tetap menopang portofoliomu.</p>
      <h4>Langkah Praktis Diversifikasi</h4>
      <ul>
        <li>Batasi porsi maksimal <strong>20% dari total portofolio</strong> untuk satu pelaku usaha.</li>
        <li>Kombinasikan minimal <strong>3 sektor usaha berbeda</strong> agar tidak rentan terhadap tren musiman satu industri saja.</li>
        <li>Gunakan fitur <strong>Target Tumbuh</strong> untuk memantau sebaran alokasi danamu secara berkala.</li>
      </ul>
      <div class="reader-takeaway"><strong>Inti Pembelajaran:</strong> Diversifikasi tidak menghilangkan risiko sepenuhnya, tetapi menjadikannya jauh lebih terukur dan stabil dalam jangka panjang.</div>
    `
  },
  {
    id: 3,
    emoji: "🔄",
    category: "Strategi Pertumbuhan",
    readTime: "5 menit baca",
    title: "Efek Bola Salju (Compounding) dari Imbal Hasil Bulanan",
    summary: "Rahasia memaksimalkan pertumbuhan aset dengan menggulung kembali cicilan pokok dan imbal hasil yang diterima setiap bulan.",
    content: `
      <p>Pendanaan produktif jangka pendek (3–9 bulan) memiliki keunggulan pada perputaran arus kas yang cepat. Setiap bulan, sebagian pokok dan imbal hasil kembali ke saldo akunmu.</p>
      <h4>Membiarkan Uang Bekerja Kembali</h4>
      <p>Alih-alih langsung membelanjakan imbal hasil yang diterima, kamu dapat menggabungkannya dengan saldo baru untuk mendanai peluang UMKM berikutnya. Seiring waktu, nilai pokok yang menghasilkan imbal hasil akan terus membesar secara eksponensial.</p>
      <h4>Simulasi Sederhana</h4>
      <ul>
        <li>Bulan ke-1 hingga ke-3: Fokus membangun portofolio dasar dengan setoran rutin yang konsisten.</li>
        <li>Bulan ke-4 ke atas: Arus pengembalian bulanan mulai cukup untuk mendanai 1 peluang baru tanpa perlu menambah dana segar terlalu besar.</li>
      </ul>
      <div class="reader-takeaway"><strong>Inti Pembelajaran:</strong> Konsistensi dalam menginvestasikan kembali imbal hasil jauh lebih berdampak dibanding menunggu memiliki modal besar di awal.</div>
    `
  },
  {
    id: 4,
    emoji: "📒",
    category: "Khusus Peminjam",
    readTime: "4 menit baca",
    title: "Cara Memisahkan Keuangan Usaha dan Pribadi bagi UMKM",
    summary: "Panduan praktis bagi pemilik usaha agar arus kas terlihat sehat dan peluang pengajuan modal lebih mudah disetujui.",
    content: `
      <p>Banyak pelaku UMKM memiliki penjualan ramai setiap hari, tetapi merasa tidak pernah memiliki sisa kas untuk mengembangkan usaha. Penyebab utamanya adalah tercampurnya uang operasional toko dengan pengeluaran rumah tangga.</p>
      <h4>3 Langkah Memisahkan Keuangan Usaha</h4>
      <ul>
        <li><strong>Gunakan Rekening Terpisah:</strong> Buat rekening khusus untuk menerima pembayaran pelanggan dan membayar pemasok bahan baku.</li>
        <li><strong>Gaji Diri Sendiri:</strong> Tetapkan nominal gaji bulanan yang wajar untuk pemilik usaha, jangan mengambil uang dari laci kasir secara acak.</li>
        <li><strong>Catat Arus Kas Harian:</strong> Simpan bukti transfer dan nota belanja agar riwayat omzet mudah diverifikasi saat mengajukan modal.</li>
      </ul>
      <div class="reader-takeaway"><strong>Inti Pembelajaran:</strong> Pembukuan yang rapi tidak hanya memudahkan persetujuan modal, tetapi juga membantu pemilik usaha mengetahui keuntungan bersih yang sebenarnya.</div>
    `
  },
  {
    id: 5,
    emoji: "🛡️",
    category: "Keamanan & Bijak Finansial",
    readTime: "3 menit baca",
    title: "Menggunakan Dana Dingin & Mengukur Kemampuan Cicilan",
    summary: "Prinsip utama sebelum mulai mendanai maupun mengajukan pinjaman modal usaha agar kondisi keuangan tetap aman.",
    content: `
      <p>Baik sebagai pemberi dana maupun pelaku usaha yang mengajukan modal, kesehatan arus kas dasar adalah fondasi utama yang tidak boleh diabaikan.</p>
      <h4>Untuk Pemberi Dana: Gunakan Dana Dingin</h4>
      <ul>
        <li>Pastikan dana darurat keluarga (minimal 3–6 bulan pengeluaran rutin) sudah terpenuhi sebelum menyalurkan dana ke UMKM.</li>
        <li>Dana yang disalurkan tidak bisa ditarik sewaktu-waktu sebelum tenor selesai, sehingga pastikan itu bukan dana kebutuhan mendesak.</li>
      </ul>
      <h4>Untuk Peminjam: Rasio Cicilan Ideal</h4>
      <ul>
        <li>Pastikan total cicilan bulanan tidak melebihi <strong>30% dari laba bersih bulanan</strong> usaha agar operasional harian tidak terganggu.</li>
      </ul>
      <div class="reader-takeaway"><strong>Inti Pembelajaran:</strong> Keputusan finansial terbaik adalah keputusan yang membuatmu tetap tenang menjalani aktivitas sehari-hari.</div>
    `
  }
];

let selectedAuthRole = "lender";
let selectedRegisterRole = "lender";
let currentRole = "lender";
let currentUserName = "Mitra Dana";
let portfolioTotal = 8500000;
let disbursedTotal = 6000000;

// 3. NOTIFIKASI TOAST & MODAL
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 2700);
}

function showModal(title, text, extraHtml = "", icon = "✦", isReader = false) {
  const cardEl = $("#modalCard");
  cardEl.classList.toggle("reader-mode", isReader);
  $("#modalIcon").textContent = icon;
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = text ? `<p>${text}</p>${extraHtml}` : extraHtml;
  $("#modal").classList.add("show");
  if (isReader) cardEl.scrollTop = 0;
}

function closeModal() {
  $("#modal").classList.remove("show");
  $("#modalCard").classList.remove("reader-mode");
  $("#modalOk").style.display = "";
  $("#modalOk").textContent = "Mengerti";
}

// 4. NAVIGASI HALAMAN & SIDEBAR
function navigate(page) {
  $$(".page").forEach(p => p.classList.remove("active"));
  const targetPage = $("#page-" + page);
  if (targetPage) targetPage.classList.add("active");

  $$(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  $$(".bottom-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));

  const labels = {
    home: "Beranda",
    market: "Marketplace",
    goals: "Target Tumbuh",
    learn: "Belajar Finansial",
    apply: "Ajukan Modal",
    activity: "Aktivitas",
    profile: "Profil Saya"
  };
  $("#pageCrumb").textContent = labels[page] || "Beranda";
  toggleSidebar(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSidebar(force) {
  const sidebar = $("#sidebar");
  const backdrop = $("#sidebarBackdrop");
  const isOpen = typeof force === "boolean" ? force : !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", isOpen);
  backdrop.classList.toggle("show", isOpen);
}

// 5. AUTENTIKASI & PERAN (PEMBERI DANA / PEMINJAM)
function setAuthMode(mode) {
  const login = mode === "login";
  $("#loginForm").classList.toggle("hidden", !login);
  $("#registerForm").classList.toggle("hidden", login);
  $("#loginTab").classList.toggle("active", login);
  $("#registerTab").classList.toggle("active", !login);
  $("#authTitle").textContent = login ? "Masuk ke akunmu" : "Buat akun DanaTumbuh";
  $("#authSubtitle").textContent = login
    ? "Lanjutkan perjalanan tumbuh bersama DanaTumbuh."
    : "Mulai langkah baru untuk tumbuh bersama.";
  $("#authSwitch").innerHTML = login
    ? 'Belum punya akun? <button type="button" id="switchToRegister">Daftar sekarang</button>'
    : 'Sudah punya akun? <button type="button" id="switchToLogin">Masuk di sini</button>';

  const sw = $("#switchToRegister");
  if (sw) sw.addEventListener("click", () => setAuthMode("register"));
  const sl = $("#switchToLogin");
  if (sl) sl.addEventListener("click", () => setAuthMode("login"));
}

function chooseRole(role, kind) {
  if (kind === "auth") selectedAuthRole = role;
  else selectedRegisterRole = role;
  $$(`[data-${kind}-role]`).forEach(b =>
    b.classList.toggle("active", b.dataset[`${kind}Role`] === role)
  );
}

function syncRoleUI(role) {
  currentRole = role;
  const isBorrower = role === "borrower";
  $("#roleToggle").innerHTML = isBorrower
    ? "Mode: Peminjam <span>⇄</span>"
    : "Mode: Pemberi Dana <span>⇄</span>";
  $("#lenderDashboard").classList.toggle("hidden", isBorrower);
  $("#borrowerDashboard").classList.toggle("hidden", !isBorrower);
  $("#profileRoleLabel").textContent = isBorrower ? "Peminjam (UMKM)" : "Pemberi Dana";
  const sideUserSmall = $(".side-user small");
  if (sideUserSmall) {
    sideUserSmall.textContent = isBorrower ? "Akun peminjam demo" : "Akun pemberi dana demo";
  }
}

function enterApplication(role, name, email = "mitra.dana@email.com", phone = "0812-3456-7890") {
  currentUserName = name || (role === "borrower" ? "Pemilik Usaha" : "Mitra Dana");
  const initials = (currentUserName.split(/\s+/).slice(0, 2).map(x => x[0]).join("") || "DT").toUpperCase();

  $("#loadingTitle").textContent = role === "borrower"
    ? "Menyiapkan dashboard usahamu"
    : "Menyiapkan dashboard pendanaan";
  $("#loadingSubtitle").textContent = "Mengamankan sesi dan menyiapkan pengalaman DanaTumbuh...";
  $("#loadingScreen").classList.add("show");

  setTimeout(() => {
    $("#loadingScreen").classList.remove("show");
    $("#authScreen").style.display = "none";
    $(".app-shell").classList.remove("app-hidden");

    const firstName = currentUserName.split(/\s+/)[0];
    $("#welcomeGreeting").innerHTML = `Selamat datang, ${firstName}! <span>👋</span>`;
    $(".side-user strong").textContent = currentUserName;
    $(".top-avatar").textContent = initials;
    $(".avatar").textContent = initials;
    $(".profile-avatar").textContent = initials;
    $(".profile-main h2").textContent = currentUserName;
    $("#profileEmail").textContent = email;
    $("#profilePhone").textContent = phone;

    syncRoleUI(role);
    navigate("home");
    toast(role === "borrower" ? "Berhasil masuk sebagai Peminjam" : "Berhasil masuk sebagai Pemberi Dana");
  }, 1100);
}

// 6. RENDER TARGET TUMBUH
function renderGoals() {
  $("#goalsSummaryPill").textContent = `${growthGoals.length} Target Aktif`;

  if (!growthGoals.length) {
    $("#goalsList").innerHTML = `
      <div class="panel" style="text-align:center;padding:34px 20px">
        <div style="font-size:40px;margin-bottom:10px">🎯</div>
        <h3>Belum ada target tumbuh</h3>
        <p class="muted">Buat target pendanaan pertamamu melalui formulir di samping untuk mulai memantau progres.</p>
      </div>`;
    return;
  }

  $("#goalsList").innerHTML = growthGoals
    .map(g => {
      const pct = Math.min(100, Math.round((g.current / g.target) * 100));
      const isDone = pct >= 100;
      return `
        <article class="goal-card">
          <div class="goal-card-top">
            <div class="goal-badge">${g.icon}</div>
            <div class="goal-card-head">
              <h3>${g.title}</h3>
              <p>${g.note}</p>
            </div>
            <span class="goal-deadline ${isDone ? "done" : ""}">${isDone ? "✓ Tercapai" : "Target: " + g.deadline}</span>
          </div>
          <div class="goal-numbers">
            <strong>${money(g.current)}</strong>
            <span>dari target ${money(g.target)}</span>
          </div>
          <div class="progress"><span style="width:${pct}%"></span></div>
          <div class="goal-actions">
            <span class="goal-pct-label">${pct}% tercapai</span>
            <div class="goal-btn-group">
              ${!isDone ? `<button type="button" class="mini-btn" data-add-goal="${g.id}">+ Tambah Rp 500rb</button>` : ""}
              <button type="button" class="mini-btn danger" data-del-goal="${g.id}">Hapus</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  $$("[data-add-goal]").forEach(btn =>
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.addGoal);
      const goal = growthGoals.find(x => x.id === id);
      if (!goal) return;
      goal.current = Math.min(goal.target, goal.current + 500000);
      renderGoals();
      toast(`Progres "${goal.title}" bertambah Rp 500.000!`);
    })
  );

  $$("[data-del-goal]").forEach(btn =>
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.delGoal);
      const idx = growthGoals.findIndex(x => x.id === id);
      if (idx > -1) {
        const removed = growthGoals.splice(idx, 1)[0];
        renderGoals();
        toast(`Target "${removed.title}" dihapus`);
      }
    })
  );
}

// 7. RENDER BELAJAR FINANSIAL (5 ARTIKEL BISA DIKLIK)
function openArticleReader(articleId) {
  const index = financialArticles.findIndex(a => a.id === articleId);
  const article = financialArticles[index];
  if (!article) return;

  const nextArticle = financialArticles[(index + 1) % financialArticles.length];
  const readerHtml = `
    <div class="reader-meta">
      <span class="article-cat">${article.category}</span>
      <span class="article-time">⏱ ${article.readTime}</span>
    </div>
    <div class="reader-content">
      ${article.content}
    </div>
    <div class="reader-nav">
      <button type="button" class="outline-btn" id="readerCloseBtn">Tutup Artikel</button>
      <button type="button" class="primary-btn" id="readerNextBtn">Artikel Berikutnya →</button>
    </div>
  `;

  $("#modalOk").style.display = "none";
  showModal(article.title, "", readerHtml, article.emoji, true);

  $("#readerCloseBtn").addEventListener("click", closeModal);
  $("#readerNextBtn").addEventListener("click", () => openArticleReader(nextArticle.id));
}

function renderLearn() {
  const featured = financialArticles[0];
  $("#learnFeatured").innerHTML = `
    <div class="learn-featured-copy">
      <span class="hero-tag">ARTIKEL UNGGULAN · ${featured.readTime.toUpperCase()}</span>
      <h2>${featured.title}</h2>
      <p>${featured.summary}</p>
      <button type="button" class="white-btn">Baca panduan lengkap <span>→</span></button>
    </div>
    <div class="learn-featured-icon" aria-hidden="true">${featured.emoji}</div>
  `;
  $("#learnFeatured").onclick = () => openArticleReader(featured.id);

  $("#articlesGrid").innerHTML = financialArticles
    .map(
      (a, i) => `
      <article class="article-card" data-article-id="${a.id}" tabindex="0" role="button" aria-label="Baca artikel: ${a.title}">
        <div>
          <div class="article-top">
            <div class="article-emoji">${a.emoji}</div>
            <div class="article-meta">
              <span class="article-cat">${a.category}</span>
              <span class="article-time">· ${a.readTime}</span>
            </div>
          </div>
          <h3>${i + 1}. ${a.title}</h3>
          <p>${a.summary}</p>
        </div>
        <div class="article-footer">
          <span>Baca artikel selengkapnya</span>
          <span>→</span>
        </div>
      </article>`
    )
    .join("");

  $$("[data-article-id]").forEach(cardEl => {
    const id = Number(cardEl.dataset.articleId);
    cardEl.addEventListener("click", () => openArticleReader(id));
    cardEl.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openArticleReader(id);
      }
    });
  });
}

// 8. RENDER MARKETPLACE, BERANDA & AKTIVITAS
function card(b) {
  const pct = Math.min(100, Math.round((b.raised / b.target) * 100));
  const riskClass = b.risk === "Menengah" ? "medium" : "";
  return `
    <article class="market-card">
      <div class="market-cover">
        <span>${b.icon}</span>
        <small class="risk-tag ${riskClass}">Risiko ${b.risk.toLowerCase()}</small>
      </div>
      <div class="market-card-body">
        <h3>${b.name}</h3>
        <p>${b.type} · Tenor ${b.duration}</p>
        <div class="progress-head"><span>Terkumpul</span><b>${pct}%</b></div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="market-meta">
          <span>Target<b>${money(b.target)}</b></span>
          <span>Imbal hasil indikatif<b>${b.returnText}</b></span>
        </div>
        <button class="primary-btn" data-business="${b.name}">Lihat peluang →</button>
      </div>
    </article>`;
}

function openBusinessModal(b) {
  const simHtml = `
    <div class="modal-sim-box">
      <label for="simFundInput">Simulasi nominal pendanaan (Rp)</label>
      <input id="simFundInput" type="number" min="100000" step="100000" value="1000000">
      <div class="modal-sim-result">
        <span>Estimasi imbal hasil (${b.returnText}):</span>
        <b id="simReturnOutput">${money(Math.round(1000000 * b.returnRate))}</b>
      </div>
    </div>
    <button class="primary-btn full-btn" id="confirmSimFund" style="margin-bottom:8px">Simulasikan Pendanaan →</button>
  `;

  $("#modalOk").style.display = "";
  showModal(
    b.name,
    `${b.desc} Target pendanaan ${money(b.target)} (terkumpul ${money(b.raised)}). Profil risiko ${b.risk}.`,
    simHtml,
    b.icon
  );
  $("#modalOk").textContent = "Tutup";

  const input = $("#simFundInput");
  const output = $("#simReturnOutput");
  input.addEventListener("input", () => {
    const val = Math.max(0, Number(input.value) || 0);
    output.textContent = money(Math.round(val * b.returnRate));
  });

  $("#confirmSimFund").addEventListener("click", () => {
    const val = Math.max(100000, Number(input.value) || 1000000);
    b.raised = Math.min(b.target, b.raised + val);
    portfolioTotal += val;
    disbursedTotal += val;
    $("#statTotalPortfolio").textContent = money(portfolioTotal);
    $("#chartMainVal").textContent = money(portfolioTotal);
    $("#statDisbursed").textContent = money(disbursedTotal);

    activities.unshift({
      name: `Simulasi Pendanaan ${b.name}`,
      date: "13 Des 2026",
      amount: `- ${money(val)}`,
      status: "Berhasil"
    });

    renderMarket();
    renderHome();
    renderActivity();
    closeModal();
    toast(`Simulasi pendanaan ${money(val)} ke ${b.name} dicatat!`);
  });
}

function renderMarket() {
  const q = $("#searchInput").value.toLowerCase();
  const risk = $("#riskFilter").value;
  const list = businesses.filter(
    b =>
      (b.name.toLowerCase().includes(q) || b.type.toLowerCase().includes(q)) &&
      (risk === "all" || b.risk === risk)
  );
  $("#marketGrid").innerHTML = list.length
    ? list.map(card).join("")
    : '<div class="panel">Tidak ada usaha yang cocok dengan pencarianmu.</div>';

  $$("[data-business]").forEach(btn =>
    btn.addEventListener("click", () => {
      const b = businesses.find(x => x.name === btn.dataset.business);
      if (b) openBusinessModal(b);
    })
  );
}

function renderHome() {
  const selected = businesses.slice(0, 2);
  $("#homeOpportunities").innerHTML = selected
    .map(
      b => `
      <div class="mini-opportunity">
        <div class="business-icon">${b.icon}</div>
        <div>
          <strong>${b.name}</strong>
          <small>${b.type} · Target ${money(b.target)}</small>
        </div>
        <button data-go="market">Lihat</button>
      </div>`
    )
    .join("");
}

function renderActivity() {
  const filter = $("#activityFilter").value;
  const filtered = activities.filter(a => filter === "all" || a.status === filter);
  $("#activityRows").innerHTML = filtered
    .map(
      a => `
      <tr>
        <td>${a.name}</td>
        <td>${a.date}</td>
        <td>${a.amount}</td>
        <td><span class="status ${a.status === "Proses" ? "process" : ""}">${a.status}</span></td>
      </tr>`
    )
    .join("");

  $("#actTotal").textContent = activities.length;
  $("#actSuccess").textContent = activities.filter(a => a.status === "Berhasil").length;
  $("#actProcess").textContent = activities.filter(a => a.status === "Proses").length;
}

// 9. EVENT LISTENERS
$("#loginTab").addEventListener("click", () => setAuthMode("login"));
$("#registerTab").addEventListener("click", () => setAuthMode("register"));
$("#switchToRegister").addEventListener("click", () => setAuthMode("register"));

$$("[data-auth-role]").forEach(b =>
  b.addEventListener("click", () => chooseRole(b.dataset.authRole, "auth"))
);
$$("[data-register-role]").forEach(b =>
  b.addEventListener("click", () => chooseRole(b.dataset.registerRole, "register"))
);

$$("[data-toggle-password]").forEach(b =>
  b.addEventListener("click", () => {
    const input = $("#" + b.dataset.togglePassword);
    input.type = input.type === "password" ? "text" : "password";
    b.textContent = input.type === "password" ? "Lihat" : "Sembunyi";
  })
);

$("#loginForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  const rawId = $("#loginIdentity").value.trim();
  const isEmail = rawId.includes("@");
  const displayName = isEmail
    ? rawId.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    : selectedAuthRole === "borrower" ? "Pemilik Usaha" : "Mitra Dana";
  enterApplication(
    selectedAuthRole,
    displayName,
    isEmail ? rawId : "mitra.dana@email.com",
    !isEmail ? rawId : "0812-3456-7890"
  );
});

$("#registerForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  enterApplication(
    selectedRegisterRole,
    $("#registerName").value.trim(),
    $("#registerEmail").value.trim(),
    $("#registerPhone").value.trim()
  );
});

$("#forgotBtn").addEventListener("click", () =>
  showModal("Pemulihan kata sandi", "Fitur reset kata sandi memerlukan backend dan verifikasi email/nomor HP. Pada prototipe ini, silakan gunakan form masuk demo dengan kata sandi bebas.")
);
$("#termsBtn").addEventListener("click", e => {
  e.preventDefault();
  showModal("Syarat & Ketentuan", "Ini adalah prototipe frontend untuk demonstrasi. Tidak menyediakan layanan pendanaan, investasi, atau transaksi uang sungguhan.");
});
$("#privacyBtn").addEventListener("click", e => {
  e.preventDefault();
  showModal("Kebijakan Privasi", "Jangan masukkan data pribadi atau data keuangan asli. Prototipe ini tidak mengirimkan data ke server.");
});

$("#logoutBtn").addEventListener("click", () => {
  if (confirm("Keluar dari sesi demo DanaTumbuh?")) {
    $(".app-shell").classList.add("app-hidden");
    $("#authScreen").style.display = "";
    setAuthMode("login");
    toast("Kamu telah keluar dari akun demo");
    window.scrollTo(0, 0);
  }
});

document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) navigate(go.dataset.go);
});

$$(".nav-link").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
$$(".bottom-link").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
$("#mobileMenu").addEventListener("click", () => toggleSidebar());
$("#sidebarBackdrop").addEventListener("click", () => toggleSidebar(false));

$("#searchInput").addEventListener("input", renderMarket);
$("#riskFilter").addEventListener("change", renderMarket);
$("#activityFilter").addEventListener("change", renderActivity);

$("#roleToggle").addEventListener("click", () => {
  const next = currentRole === "lender" ? "borrower" : "lender";
  syncRoleUI(next);
  toast(next === "borrower" ? "Beralih ke Dashboard Peminjam" : "Beralih ke Dashboard Pemberi Dana");
});

$("#notifBtn").addEventListener("click", () =>
  showModal("Notifikasi", "Belum ada notifikasi baru. Pengingat transaksi dan pembaruan pendanaan akan tampil di sini.", "", "🔔")
);
$("#helpBtn").addEventListener("click", () =>
  showModal("Pusat bantuan", "Hubungi tim dukungan DanaTumbuh melalui kanal resmi yang nantinya disediakan oleh pengelola aplikasi.", "", "💬")
);
$("#periodBtn").addEventListener("click", () =>
  showModal("Periode portofolio", "Grafik pada prototipe ini menampilkan ilustrasi perkembangan 6 bulan terakhir. Filter periode dinamis akan tersedia setelah data backend terhubung.", "", "📅")
);
$("#chartOptions").addEventListener("click", () =>
  showModal("Opsi grafik", "Grafik ini adalah data ilustrasi. Pada versi lanjutan, kamu dapat memilih tampilan nilai portofolio, dana tersalurkan, dan imbal hasil.", "", "📊")
);

$("#goalForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = $("#goalTitleInput").value.trim();
  const icon = $("#goalCategoryInput").value;
  const target = Math.max(500000, Number($("#goalTargetInput").value) || 5000000);
  const current = Math.max(0, Number($("#goalCurrentInput").value) || 0);
  const deadline = $("#goalDeadlineInput").value.trim();
  const note = $("#goalNoteInput").value.trim() || "Target pertumbuhan pendanaan produktif.";

  growthGoals.unshift({
    id: Date.now(),
    icon,
    title,
    target,
    current,
    deadline,
    note
  });

  renderGoals();
  e.target.reset();
  $("#goalTargetInput").value = 10000000;
  $("#goalCurrentInput").value = 2500000;
  toast(`Target baru "${title}" berhasil ditambahkan!`);
});

$("#modalClose").addEventListener("click", closeModal);
$("#modalOk").addEventListener("click", closeModal);
$("#modal").addEventListener("click", e => {
  if (e.target.id === "modal") closeModal();
});

function updateInstallment() {
  const amount = Number($("#loanAmount").value) || 0;
  const tenor = Number($("#loanTenor").value) || 1;
  $("#installment").textContent = money(Math.ceil(amount / tenor)) + " / bulan";
}
$("#loanAmount").addEventListener("input", updateInstallment);
$("#loanTenor").addEventListener("change", updateInstallment);

$("#loanForm").addEventListener("submit", e => {
  e.preventDefault();
  const bizName = $("#applyBusiness").value.trim() || "Usaha Baru";
  const amount = Number($("#loanAmount").value) || 5000000;

  $("#borrowerStatusText").textContent = "Sedang ditinjau";
  $("#borrowerStatusSub").textContent = `Pengajuan ${bizName} (${money(amount)})`;
  $("#borrowerStepCount").textContent = "2/5";

  activities.unshift({
    name: `Pengajuan Modal: ${bizName}`,
    date: "13 Des 2026",
    amount: money(amount),
    status: "Proses"
  });
  renderActivity();

  showModal(
    "Simulasi berhasil dibuat",
    `Pengajuan modal untuk "${bizName}" sebesar ${money(amount)} telah diproses di tampilan demo dan status pada Dashboard Peminjam telah diperbarui.`,
    "",
    "✅"
  );
});

$("#exportBtn").addEventListener("click", () => {
  const rows = [
    ["Aktivitas", "Tanggal", "Nominal", "Status"],
    ...activities.map(a => [a.name, a.date, a.amount, a.status])
  ];
  const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(",")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "riwayat-danatumbuh-demo.csv";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Laporan CSV demo berhasil diunduh");
});

$("#editProfile").addEventListener("click", () =>
  showModal("Edit profil", "Pengelolaan profil akan terhubung ke sistem akun pada tahap pengembangan backend.", "", "👤")
);

// INISIALISASI AWAL
renderHome();
renderMarket();
renderGoals();
renderLearn();
renderActivity();
updateInstallment();
