const STORAGE_KEY = "generator_makalah_v3_state";

const textFields = [
  "judul",
  "keterangan",
  "penulis",
  "pengampu",
  "instansi",
  "fakultas",
  "kota",
  "tahun",
  "pengantar",
  "pengantar-tanggal",
  "pengantar-ttd",
  "latar",
  "rumusan",
  "tujuan",
  "kesimpulan",
  "saran",
  "pustaka"
];

const contohData = {
  jenjang: "kuliah",
  judul: "Pemanfaatan Kecerdasan Buatan dalam Meningkatkan Efektivitas Belajar",
  keterangan: "Disusun untuk memenuhi tugas mata kuliah Bahasa Indonesia\nSemester Ganjil Tahun Ajaran 2026/2027",
  penulis: "Budi Santoso (NIM: 26010012)\nSiti Rahma (NIM: 26010025)",
  pengampu: "Dr. Andi Wijaya, M.Kom.",
  instansi: "Program Studi Informatika",
  fakultas: "Fakultas Teknologi Informasi",
  kota: "Pekanbaru",
  tahun: "2026",
  pengantar:
    "Puji syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa karena atas rahmat dan karunia-Nya, makalah ini dapat diselesaikan tepat waktu.\n\nPenulis menyadari bahwa makalah ini masih memiliki kekurangan. Oleh karena itu, kritik dan saran yang membangun sangat diharapkan demi kesempurnaan karya tulis di masa mendatang.",
  "pengantar-tanggal": "25 Desember 2026",
  "pengantar-ttd": "Penulis",
  latar:
    "Perkembangan teknologi digital telah membawa perubahan besar dalam dunia pendidikan. Salah satu inovasi yang banyak dimanfaatkan saat ini adalah kecerdasan buatan yang dapat membantu pelajar dan mahasiswa memahami materi dengan lebih cepat dan interaktif.\n\nMeskipun menawarkan berbagai kemudahan, penggunaan teknologi ini tetap memerlukan pendampingan serta kesadaran literasi digital agar penulis dan pembaca tetap berpikir kritis dan tidak bergantung sepenuhnya pada jawaban instan.",
  rumusan:
    "Apa saja manfaat utama kecerdasan buatan dalam proses belajar?\nBagaimana tantangan yang dihadapi saat memanfaatkan teknologi tersebut?\nBagaimana cara menggunakan kecerdasan buatan secara bijak dan efektif?",
  tujuan:
    "Menjelaskan manfaat kecerdasan buatan dalam menunjang kegiatan belajar.\nMengidentifikasi tantangan penggunaan teknologi dalam lingkungan pendidikan.\nMemberikan panduan penggunaan teknologi belajar secara bijak.",
  subbab: [
    {
      judul: "Pengertian dan Peran Kecerdasan Buatan",
      isi: "Kecerdasan buatan dapat berperan sebagai asisten belajar yang membantu merangkum materi, menjelaskan konsep sulit dengan bahasa sederhana, serta memberikan latihan soal sesuai tingkat kemampuan pengguna."
    },
    {
      judul: "Tantangan dan Etika Penggunaan",
      isi: "Tantangan utama meliputi risiko ketergantungan berlebihan dan kurangnya verifikasi terhadap informasi yang dihasilkan. Oleh karena itu, pengguna perlu membandingkan informasi dengan buku teks atau jurnal ilmiah resmi serta tetap mencantumkan sumber yang valid."
    }
  ],
  kesimpulan:
    "Pemanfaatan kecerdasan buatan dapat meningkatkan efektivitas belajar apabila digunakan sebagai alat bantu untuk memahami konsep, bukan sebagai pengganti proses berpikir mandiri.",
  saran:
    "Pelajar dan mahasiswa disarankan untuk selalu membaca ulang dan memverifikasi setiap informasi yang diperoleh dari teknologi digital. Pendidik juga diharapkan memberikan arahan mengenai etika penggunaan teknologi dalam tugas akademik.",
  pustaka:
    "Arsyad, A. (2022). Media Pembelajaran Digital. Jakarta: Rajawali Pers.\nKementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2024). Panduan Literasi Digital untuk Pelajar. Jakarta: Kemendikbudristek."
};

let subbabList = [];
let logoDataUrl = "";
let pendingAction = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hasExistingContent() {
  const keys = ["latar", "rumusan", "tujuan", "kesimpulan", "saran"];
  const textFilled = keys.some((k) => document.getElementById("inp-" + k).value.trim().length > 0);
  const subFilled = subbabList.some((s) => s.judul.trim() || s.isi.trim());
  return textFilled || subFilled;
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-message").textContent = message;
  pendingAction = onConfirm;
  document.getElementById("confirm-modal").classList.remove("hidden");
}

function closeConfirmModal() {
  pendingAction = null;
  document.getElementById("confirm-modal").classList.add("hidden");
}

/* Terapkan Variabel Kustom CSS & @page Margin */
function applyCustomStyles() {
  const root = document.documentElement;
  const font = document.getElementById("cfg-font").value;
  const size = document.getElementById("cfg-fontsize").value;
  const spacing = document.getElementById("cfg-spacing").value;
  const logoSize = document.getElementById("cfg-logo-size").value;
  const margin = document.getElementById("cfg-margin").value;

  root.style.setProperty("--paper-font", font);
  root.style.setProperty("--paper-size", size);
  root.style.setProperty("--paper-spacing", spacing);
  root.style.setProperty("--logo-size", logoSize);

  let styleEl = document.getElementById("dynamic-print-style");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamic-print-style";
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `@media print { @page { size: A4; margin: ${margin}; } }`;

  // Label Guru vs Dosen
  const jenjang = document.getElementById("cfg-jenjang").value;
  document.getElementById("label-pengampu").textContent =
    jenjang === "kuliah" ? "Dosen Pengampu:" : "Guru Pengampu:";

  // Tampil / Sembunyikan Bagian
  const showPengantar = document.getElementById("chk-kata-pengantar").checked;
  const showToc = document.getElementById("chk-daftar-isi").checked;
  const showPustaka = document.getElementById("chk-pustaka").checked;

  document.getElementById("card-kata-pengantar").classList.toggle("hidden", !showPengantar);
  document.getElementById("page-kata-pengantar").classList.toggle("hidden", !showPengantar);
  document.getElementById("page-daftar-isi").classList.toggle("hidden", !showToc);
  document.getElementById("card-pustaka").classList.toggle("hidden", !showPustaka);
  document.getElementById("page-pustaka").classList.toggle("hidden", !showPustaka);
}

/* Sub-bab Dinamis Editor */
function renderSubbabEditor() {
  const container = document.getElementById("subbab-container");
  container.innerHTML = "";
  subbabList.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "subbab-item";
    div.innerHTML = `
      <div class="subbab-item-header">
        <span class="subbab-badge">Sub-bab 2.${idx + 1}</span>
        ${subbabList.length > 1 ? `<button type="button" class="btn btn-secondary btn-sm btn-del-subbab" data-idx="${idx}">Hapus</button>` : ""}
      </div>
      <div class="form-group">
        <label>Judul Sub-bab</label>
        <input type="text" class="inp-subbab-judul" data-idx="${idx}" value="${escapeHtml(item.judul)}" placeholder="Contoh: Pengertian Dasar" />
      </div>
      <div class="form-group">
        <label>Isi Pembahasan</label>
        <textarea class="inp-subbab-isi" data-idx="${idx}" rows="4" placeholder="Tulis penjelasan sub-bab di sini...">${escapeHtml(item.isi)}</textarea>
      </div>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll(".inp-subbab-judul").forEach((el) => {
    el.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.idx);
      subbabList[i].judul = e.target.value;
      renderPreview();
      saveState();
    });
  });

  container.querySelectorAll(".inp-subbab-isi").forEach((el) => {
    el.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.idx);
      subbabList[i].isi = e.target.value;
      renderPreview();
      saveState();
    });
  });

  container.querySelectorAll(".btn-del-subbab").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.target.dataset.idx);
      subbabList.splice(i, 1);
      renderSubbabEditor();
      renderPreview();
      saveState();
    });
  });
}

function renderParagraphs(container, text) {
  container.innerHTML = "";
  const parts = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  parts.forEach((part) => {
    const p = document.createElement("p");
    p.textContent = part;
    container.appendChild(p);
  });
}

function renderList(containerId, text) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  lines.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    container.appendChild(li);
  });
}

function renderLogoPreview() {
  const img = document.getElementById("out-logo-img");
  const placeholder = document.getElementById("out-logo-placeholder");
  const btnHapus = document.getElementById("btn-hapus-logo");
  if (logoDataUrl) {
    img.src = logoDataUrl;
    img.classList.remove("hidden");
    placeholder.classList.add("hidden");
    btnHapus.classList.remove("hidden");
  } else {
    img.src = "";
    img.classList.add("hidden");
    placeholder.classList.remove("hidden");
    btnHapus.classList.add("hidden");
  }
}

function renderToc() {
  const toc = document.getElementById("out-toc");
  const showPengantar = document.getElementById("chk-kata-pengantar").checked;
  const showPustaka = document.getElementById("chk-pustaka").checked;

  let html = `<li><span>HALAMAN JUDUL</span><span>i</span></li>`;
  let roman = 2;
  if (showPengantar) {
    html += `<li><span>KATA PENGANTAR</span><span>ii</span></li>`;
    roman = 3;
  }
  const tocRoman = roman === 3 ? "iii" : "ii";
  html += `<li><span>DAFTAR ISI</span><span>${tocRoman}</span></li>`;
  html += `<li><span>BAB I PENDAHULUAN</span><span>1</span></li>`;
  html += `<li class="toc-sub"><span>1.1 Latar Belakang</span><span>1</span></li>`;
  html += `<li class="toc-sub"><span>1.2 Rumusan Masalah</span><span>1</span></li>`;
  html += `<li class="toc-sub"><span>1.3 Tujuan Penulisan</span><span>1</span></li>`;
  html += `<li><span>BAB II PEMBAHASAN</span><span>2</span></li>`;

  subbabList.forEach((s, idx) => {
    const title = s.judul.trim() || `Sub-bab ${idx + 1}`;
    html += `<li class="toc-sub"><span>2.${idx + 1} ${escapeHtml(title)}</span><span>2</span></li>`;
  });

  html += `<li><span>BAB III PENUTUP</span><span>3</span></li>`;
  html += `<li class="toc-sub"><span>3.1 Kesimpulan</span><span>3</span></li>`;
  html += `<li class="toc-sub"><span>3.2 Saran</span><span>3</span></li>`;
  if (showPustaka) {
    html += `<li><span>DAFTAR PUSTAKA</span><span>4</span></li>`;
  }
  toc.innerHTML = html;
}

function renderPreview() {
  applyCustomStyles();
  const getVal = (id) => document.getElementById("inp-" + id).value.trim();

  document.getElementById("out-judul").textContent = getVal("judul") || "JUDUL MAKALAH";
  document.getElementById("out-keterangan").innerHTML = getVal("keterangan")
    .split("\n")
    .map((line) => escapeHtml(line))
    .join("<br />");

  document.getElementById("out-penulis").innerHTML = getVal("penulis")
    .split("\n")
    .filter(Boolean)
    .map((line) => `<div>${escapeHtml(line)}</div>`)
    .join("");

  const pengampu = getVal("pengampu");
  const pengampuWrap = document.getElementById("out-pengampu-wrap");
  if (pengampu) {
    document.getElementById("out-pengampu").textContent = pengampu;
    pengampuWrap.classList.remove("hidden");
  } else {
    pengampuWrap.classList.add("hidden");
  }

  document.getElementById("out-instansi").textContent = getVal("instansi");
  document.getElementById("out-fakultas").textContent = getVal("fakultas");
  document.getElementById("out-kota-tahun").textContent = [getVal("kota"), getVal("tahun")]
    .filter(Boolean)
    .join(", ");

  renderParagraphs(document.getElementById("out-pengantar"), getVal("pengantar"));
  document.getElementById("out-pengantar-kota-tgl").textContent = [
    getVal("kota"),
    getVal("pengantar-tanggal")
  ]
    .filter(Boolean)
    .join(", ");
  document.getElementById("out-pengantar-ttd").textContent = getVal("pengantar-ttd") || "Penulis";

  renderParagraphs(document.getElementById("out-latar"), getVal("latar"));
  renderList("out-rumusan", getVal("rumusan"));
  renderList("out-tujuan", getVal("tujuan"));

  // Render BAB II Sub-bab Dinamis
  const bab2 = document.getElementById("out-pembahasan-container");
  bab2.innerHTML = "";
  subbabList.forEach((s, idx) => {
    const h3 = document.createElement("h3");
    h3.className = "sub-title";
    h3.textContent = `2.${idx + 1} ${s.judul.trim() || "Pembahasan"}`;
    const div = document.createElement("div");
    div.className = "body-text";
    renderParagraphs(div, s.isi);
    bab2.appendChild(h3);
    bab2.appendChild(div);
  });

  renderParagraphs(document.getElementById("out-kesimpulan"), getVal("kesimpulan"));
  renderParagraphs(document.getElementById("out-saran"), getVal("saran"));
  renderParagraphs(document.getElementById("out-pustaka"), getVal("pustaka"));

  renderLogoPreview();
  renderToc();
}

function saveState() {
  try {
    const state = {
      cfg: {
        jenjang: document.getElementById("cfg-jenjang").value,
        font: document.getElementById("cfg-font").value,
        fontsize: document.getElementById("cfg-fontsize").value,
        spacing: document.getElementById("cfg-spacing").value,
        margin: document.getElementById("cfg-margin").value,
        logoSize: document.getElementById("cfg-logo-size").value,
        showPengantar: document.getElementById("chk-kata-pengantar").checked,
        showToc: document.getElementById("chk-daftar-isi").checked,
        showPustaka: document.getElementById("chk-pustaka").checked
      },
      fields: {},
      subbab: subbabList,
      logoDataUrl
    };
    textFields.forEach((k) => {
      state.fields[k] = document.getElementById("inp-" + k).value;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Abaikan jika penyimpanan penuh
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const state = JSON.parse(raw);
    if (state.cfg) {
      document.getElementById("cfg-jenjang").value = state.cfg.jenjang || "kuliah";
      document.getElementById("cfg-font").value = state.cfg.font || '"Times New Roman", Times, serif';
      document.getElementById("cfg-fontsize").value = state.cfg.fontsize || "12pt";
      document.getElementById("cfg-spacing").value = state.cfg.spacing || "1.5";
      document.getElementById("cfg-margin").value = state.cfg.margin || "40mm 40mm 30mm 30mm";
      document.getElementById("cfg-logo-size").value = state.cfg.logoSize || "120px";
      document.getElementById("chk-kata-pengantar").checked = state.cfg.showPengantar !== false;
      document.getElementById("chk-daftar-isi").checked = state.cfg.showToc !== false;
      document.getElementById("chk-pustaka").checked = state.cfg.showPustaka !== false;
    }
    if (state.fields) {
      textFields.forEach((k) => {
        if (state.fields[k] !== undefined) {
          document.getElementById("inp-" + k).value = state.fields[k];
        }
      });
    }
    subbabList = Array.isArray(state.subbab) && state.subbab.length ? state.subbab : contohData.subbab.map((s) => ({ ...s }));
    logoDataUrl = state.logoDataUrl || "";
    return true;
  } catch (e) {
    return false;
  }
}

function setFormData(data) {
  textFields.forEach((k) => {
    if (data[k] !== undefined) {
      document.getElementById("inp-" + k).value = data[k];
    }
  });
  if (Array.isArray(data.subbab)) {
    subbabList = data.subbab.map((s) => ({ ...s }));
  }
  renderSubbabEditor();
  renderPreview();
  saveState();
}

function buildPromptText() {
  const jenjang = document.getElementById("cfg-jenjang").value === "kuliah" ? "Kuliah / Perguruan Tinggi" : "SMA / SMK";
  const judul =
    document.getElementById("quick-judul").value.trim() ||
    document.getElementById("inp-judul").value.trim() ||
    "[Isi Judul Makalah]";
  const bidang = document.getElementById("quick-bidang").value;
  const jenis = document.getElementById("quick-jenis").value;
  const kataKunci = document.getElementById("quick-kata-kunci").value.trim();

  return `Buatkan draf makalah ${jenis} tingkat ${jenjang} berbahasa Indonesia yang rapi, formal, dan sesuai kaidah akademik:
- Judul: "${judul}"
- Bidang / Mapel / Matkul: ${bidang}${kataKunci ? `\n- Fokus / Kata Kunci: ${kataKunci}` : ""}

Susun dengan struktur:
1. KATA PENGANTAR (singkat & formal)
2. BAB I PENDAHULUAN
   - 1.1 Latar Belakang (2–3 paragraf)
   - 1.2 Rumusan Masalah (3 pertanyaan)
   - 1.3 Tujuan Penulisan (3 poin sesuai rumusan)
3. BAB II PEMBAHASAN (bagi menjadi 2–3 sub-bab yang jelas)
4. BAB III PENUTUP (3.1 Kesimpulan & 3.2 Saran)
5. DAFTAR PUSTAKA (format APA)`;
}

function applyGeneratedOutline() {
  const titleInput = document.getElementById("quick-judul").value.trim();
  const bidang = document.getElementById("quick-bidang").value;
  const jenis = document.getElementById("quick-jenis").value;
  const kataKunci = document.getElementById("quick-kata-kunci").value.trim();
  const fokusText = kataKunci ? ` dengan fokus pada ${kataKunci}` : "";

  setFormData({
    judul: titleInput,
    keterangan: `Makalah ${jenis}\nDisusun untuk memenuhi tugas ${bidang}\nTahun Ajaran 2026/2027`,
    pengantar: `Puji syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa karena makalah berjudul "${titleInput}" ini dapat diselesaikan dengan baik.\n\nPenulis berharap makalah ini bermanfaat bagi pembaca dan terbuka terhadap kritik serta saran yang membangun.`,
    latar: `Topik mengenai "${titleInput}" merupakan bahasan penting dalam bidang ${bidang}${fokusText}. Pemahaman yang tepat terhadap topik ini membantu pembaca melihat konsep dasar, manfaat, serta relevansinya.\n\nMelalui makalah ${jenis.toLowerCase()} ini, penulis menyusun pembahasan secara sistematis agar mudah dipahami.`,
    rumusan: `Apa pengertian dan konsep dasar dari ${titleInput}?\nApa saja aspek atau faktor utama yang berkaitan dengan ${titleInput}${fokusText}?\nBagaimana penerapan atau solusi yang tepat terkait ${titleInput}?`,
    tujuan: `Menjelaskan konsep dasar mengenai ${titleInput}.\nMenguraikan aspek dan faktor utama yang memengaruhi ${titleInput}.\nMemberikan kesimpulan serta saran yang relevan.`,
    subbab: [
      {
        judul: `Pengertian dan Konsep Dasar ${titleInput}`,
        isi: `Bagian ini membahas definisi umum serta ruang lingkup "${titleInput}" dalam bidang ${bidang}. Kamu dapat menambahkan kutipan dari buku teks atau jurnal resmi.`
      },
      {
        judul: "Analisis dan Penerapan",
        isi: `Selanjutnya, uraikan poin-poin utama${fokusText} beserta contoh nyata atau studi kasus agar isi makalah semakin jelas dan mudah dipahami.`
      }
    ],
    kesimpulan: `Berdasarkan pembahasan di atas, dapat disimpulkan bahwa ${titleInput} memiliki peran penting dalam bidang ${bidang} dan memerlukan pemahaman yang tepat.`,
    saran: `Pembaca diharapkan dapat memperdalam pemahaman mengenai ${titleInput} melalui berbagai sumber resmi serta menerapkannya secara bijak.`,
    pustaka: `[Nama Penulis]. (Tahun). [Judul Buku atau Artikel terkait ${titleInput}]. [Kota]: [Penerbit].`
  });
  showToast("Kerangka otomatis berhasil dibuat!");
}

// Event Listener Input Pengaturan Kustom
[
  "cfg-jenjang",
  "cfg-font",
  "cfg-fontsize",
  "cfg-spacing",
  "cfg-margin",
  "cfg-logo-size",
  "chk-kata-pengantar",
  "chk-daftar-isi",
  "chk-pustaka"
].forEach((id) => {
  document.getElementById(id).addEventListener("change", () => {
    if (id === "cfg-jenjang") {
      const isKuliah = document.getElementById("cfg-jenjang").value === "kuliah";
      document.getElementById("cfg-margin").value = isKuliah ? "40mm 40mm 30mm 30mm" : "30mm 25mm 25mm 25mm";
    }
    renderPreview();
    saveState();
  });
});

// Event Listener Input Teks
textFields.forEach((k) => {
  document.getElementById("inp-" + k).addEventListener("input", () => {
    renderPreview();
    saveState();
  });
});

// Upload Logo
document.getElementById("inp-logo").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    logoDataUrl = ev.target.result;
    renderLogoPreview();
    saveState();
    showToast("Logo berhasil diunggah!");
  };
  reader.readAsDataURL(file);
});

document.getElementById("btn-hapus-logo").addEventListener("click", () => {
  logoDataUrl = "";
  document.getElementById("inp-logo").value = "";
  renderLogoPreview();
  saveState();
  showToast("Logo dihapus.");
});

// Tambah Sub-bab
document.getElementById("btn-add-subbab").addEventListener("click", () => {
  subbabList.push({ judul: "", isi: "" });
  renderSubbabEditor();
  renderPreview();
  saveState();
});

// Perbarui prompt
["quick-judul", "quick-bidang", "quick-jenis", "quick-kata-kunci"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById("prompt-output").value = buildPromptText();
  });
});

// Tombol Generate
document.getElementById("btn-generate").addEventListener("click", () => {
  const titleInput = document.getElementById("quick-judul").value.trim();
  if (!titleInput) {
    showToast("Masukkan judul makalah terlebih dahulu.");
    document.getElementById("quick-judul").focus();
    return;
  }
  if (hasExistingContent()) {
    openConfirmModal(
      "Timpa Isi Makalah?",
      "Isi makalah yang sedang kamu edit akan ditimpa dengan kerangka otomatis baru. Yakin ingin melanjutkan?",
      applyGeneratedOutline
    );
  } else {
    applyGeneratedOutline();
  }
});

// Tombol Contoh
document.getElementById("btn-contoh").addEventListener("click", () => {
  if (hasExistingContent()) {
    openConfirmModal(
      "Muat Data Contoh?",
      "Isi makalah yang sedang kamu edit akan diganti dengan data contoh. Yakin ingin melanjutkan?",
      () => {
        setFormData(contohData);
        showToast("Data contoh dimuat.");
      }
    );
  } else {
    setFormData(contohData);
    showToast("Data contoh dimuat.");
  }
});

// Tombol Reset
document.getElementById("btn-reset").addEventListener("click", () => {
  openConfirmModal(
    "Reset Semua Data?",
    "Semua tulisan dan pengaturan yang tersimpan akan dihapus. Yakin ingin mereset?",
    () => {
      localStorage.removeItem(STORAGE_KEY);
      logoDataUrl = "";
      document.getElementById("inp-logo").value = "";
      textFields.forEach((k) => (document.getElementById("inp-" + k).value = ""));
      subbabList = [{ judul: "", isi: "" }];
      renderSubbabEditor();
      renderPreview();
      showToast("Data berhasil direset.");
    }
  );
});

// Salin & Lihat Prompt
document.getElementById("btn-copy-prompt").addEventListener("click", async () => {
  const promptText = buildPromptText();
  document.getElementById("prompt-output").value = promptText;
  try {
    await navigator.clipboard.writeText(promptText);
    showToast("Prompt berhasil disalin!");
  } catch (err) {
    const out = document.getElementById("prompt-output");
    document.getElementById("prompt-preview-box").classList.remove("hidden");
    out.select();
    document.execCommand("copy");
    showToast("Prompt disalin!");
  }
});

document.getElementById("btn-toggle-prompt").addEventListener("click", () => {
  const box = document.getElementById("prompt-preview-box");
  const btn = document.getElementById("btn-toggle-prompt");
  document.getElementById("prompt-output").value = buildPromptText();
  box.classList.toggle("hidden");
  btn.textContent = box.classList.contains("hidden") ? "Lihat Prompt" : "Sembunyikan Prompt";
});

// Cetak / PDF
document.getElementById("btn-cetak").addEventListener("click", () => window.print());

// Modal
document.getElementById("modal-cancel").addEventListener("click", closeConfirmModal);
document.getElementById("modal-confirm").addEventListener("click", () => {
  const action = pendingAction;
  closeConfirmModal();
  if (typeof action === "function") action();
});
document.getElementById("confirm-modal").addEventListener("click", (e) => {
  if (e.target.id === "confirm-modal") closeConfirmModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeConfirmModal();
});

// Tab Mobile
const workspace = document.querySelector(".workspace");
const tabEditor = document.getElementById("tab-editor");
const tabPratinjau = document.getElementById("tab-pratinjau");

tabEditor.addEventListener("click", () => {
  workspace.classList.remove("show-preview");
  tabEditor.classList.add("active");
  tabPratinjau.classList.remove("active");
});

tabPratinjau.addEventListener("click", () => {
  workspace.classList.add("show-preview");
  tabPratinjau.classList.add("active");
  tabEditor.classList.remove("active");
});

// Inisialisasi
if (loadState()) {
  renderSubbabEditor();
  renderPreview();
} else {
  setFormData(contohData);
}
document.getElementById("prompt-output").value = buildPromptText();
