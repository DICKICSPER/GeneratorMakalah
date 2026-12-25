const fields = [
  "judul",
  "keterangan",
  "penulis",
  "instansi",
  "fakultas",
  "kota",
  "tahun",
  "latar",
  "rumusan",
  "tujuan",
  "pembahasan",
  "kesimpulan",
  "saran",
  "pustaka"
];

const contohData = {
  judul: "Pemanfaatan Kecerdasan Buatan dalam Meningkatkan Efektivitas Belajar Siswa",
  keterangan: "Disusun untuk memenuhi tugas mata pelajaran Bahasa Indonesia\nSemester Ganjil Tahun Ajaran 2026/2027",
  penulis: "Budi Santoso (NIM: 26010012)\nSiti Rahma (NIM: 26010025)",
  instansi: "Program Studi Informatika",
  fakultas: "Fakultas Teknologi Informasi",
  kota: "Pekanbaru",
  tahun: "2026",
  latar:
    "Perkembangan teknologi digital telah membawa perubahan besar dalam dunia pendidikan. Salah satu inovasi yang banyak dimanfaatkan saat ini adalah kecerdasan buatan yang dapat membantu siswa memahami materi dengan lebih cepat dan interaktif.\n\nMeskipun menawarkan berbagai kemudahan, penggunaan teknologi ini tetap memerlukan pendampingan serta kesadaran literasi digital agar siswa tetap berpikir kritis dan tidak bergantung sepenuhnya pada jawaban instan.",
  rumusan:
    "Apa saja manfaat utama kecerdasan buatan dalam proses belajar siswa?\nBagaimana tantangan yang dihadapi saat memanfaatkan teknologi tersebut di sekolah?\nBagaimana cara menggunakan kecerdasan buatan secara bijak dan efektif?",
  tujuan:
    "Menjelaskan manfaat kecerdasan buatan dalam menunjang kegiatan belajar.\nMengidentifikasi tantangan penggunaan teknologi dalam lingkungan pendidikan.\nMemberikan panduan penggunaan teknologi belajar secara bijak.",
  pembahasan:
    "Kecerdasan buatan dapat berperan sebagai asisten belajar yang membantu merangkum materi, menjelaskan konsep sulit dengan bahasa sederhana, serta memberikan latihan soal sesuai tingkat kemampuan siswa.\n\nDi sisi lain, tantangan utama meliputi risiko ketergantungan berlebihan dan kurangnya verifikasi terhadap informasi yang dihasilkan. Oleh karena itu, siswa perlu membandingkan informasi dengan buku teks atau sumber resmi dan tetap mendiskusikannya bersama guru.",
  kesimpulan:
    "Pemanfaatan kecerdasan buatan dapat meningkatkan efektivitas belajar apabila digunakan sebagai alat bantu untuk memahami konsep, bukan sebagai pengganti proses berpikir mandiri.",
  saran:
    "Siswa disarankan untuk selalu membaca ulang dan memverifikasi setiap informasi yang diperoleh dari teknologi digital. Guru dan sekolah juga diharapkan dapat memberikan arahan mengenai etika penggunaan teknologi dalam tugas akademik.",
  pustaka:
    "Arsyad, A. (2022). Media Pembelajaran Digital. Jakarta: Rajawali Pers.\nKementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2024). Panduan Literasi Digital untuk Pelajar. Jakarta: Kemendikbudristek."
};

let pendingAction = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

function hasExistingContent() {
  const contentFields = ["latar", "rumusan", "tujuan", "pembahasan", "kesimpulan", "saran"];
  return contentFields.some((key) => {
    const el = document.getElementById("inp-" + key);
    return el && el.value.trim().length > 0;
  });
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

function setFormData(data) {
  fields.forEach((key) => {
    const el = document.getElementById("inp-" + key);
    if (el && data[key] !== undefined) {
      el.value = data[key];
    }
  });
  renderPreview();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderParagraphs(containerId, text) {
  const container = document.getElementById(containerId);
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

function renderPreview() {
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

  document.getElementById("out-instansi").textContent = getVal("instansi");
  document.getElementById("out-fakultas").textContent = getVal("fakultas");
  document.getElementById("out-kota-tahun").textContent = [getVal("kota"), getVal("tahun")]
    .filter(Boolean)
    .join(", ");

  renderParagraphs("out-latar", getVal("latar"));
  renderList("out-rumusan", getVal("rumusan"));
  renderList("out-tujuan", getVal("tujuan"));
  renderParagraphs("out-pembahasan", getVal("pembahasan"));
  renderParagraphs("out-kesimpulan", getVal("kesimpulan"));
  renderParagraphs("out-saran", getVal("saran"));
  renderParagraphs("out-pustaka", getVal("pustaka"));
}

function buildPromptText() {
  const judul =
    document.getElementById("quick-judul").value.trim() ||
    document.getElementById("inp-judul").value.trim() ||
    "[Isi Judul Makalah]";
  const bidang = document.getElementById("quick-bidang").value;
  const jenis = document.getElementById("quick-jenis").value;
  const kataKunci = document.getElementById("quick-kata-kunci").value.trim();

  return `Buatkan draf makalah ${jenis} berbahasa Indonesia yang rapi, formal, dan terstruktur dengan detail berikut:
- Judul: "${judul}"
- Bidang / Mata Pelajaran: ${bidang}${kataKunci ? `\n- Fokus / Kata Kunci: ${kataKunci}` : ""}

Susun dengan bagian berikut agar mudah disalin ke editor makalah:
1. BAB I PENDAHULUAN
   - 1.1 Latar Belakang (2–3 paragraf)
   - 1.2 Rumusan Masalah (3 pertanyaan)
   - 1.3 Tujuan Penulisan (3 poin sesuai rumusan masalah)
2. BAB II PEMBAHASAN (penjelasan lengkap dan terstruktur)
3. BAB III PENUTUP
   - 3.1 Kesimpulan
   - 3.2 Saran
4. DAFTAR PUSTAKA (cantumkan referensi relevan atau placeholder jika belum tersedia)`;
}

function applyGeneratedOutline() {
  const titleInput = document.getElementById("quick-judul").value.trim();
  const bidang = document.getElementById("quick-bidang").value;
  const jenis = document.getElementById("quick-jenis").value;
  const kataKunci = document.getElementById("quick-kata-kunci").value.trim();
  const fokusText = kataKunci ? ` dengan fokus pada ${kataKunci}` : "";

  const draft = {
    judul: titleInput,
    keterangan: `Makalah ${jenis}\nDisusun untuk memenuhi tugas mata pelajaran ${bidang}\nTahun Ajaran 2026/2027`,
    latar: `Topik mengenai "${titleInput}" merupakan salah satu bahasan penting dalam bidang ${bidang}${fokusText}. Pemahaman yang tepat terhadap topik ini membantu pembaca melihat konsep dasar, manfaat, serta relevansinya dalam kehidupan sehari-hari.\n\nMelalui makalah ${jenis.toLowerCase()} ini, penulis menyusun kerangka pembahasan yang sistematis agar mudah dipahami dan dapat menjadi bahan referensi belajar.`,
    rumusan: `Apa pengertian dan konsep dasar dari ${titleInput}?\nApa saja aspek atau faktor utama yang berkaitan dengan ${titleInput}${fokusText}?\nBagaimana penerapan atau solusi yang tepat terkait ${titleInput}?`,
    tujuan: `Menjelaskan konsep dasar mengenai ${titleInput}.\nMenguraikan aspek dan faktor utama yang memengaruhi ${titleInput}.\nMemberikan kesimpulan serta saran yang relevan terkait ${titleInput}.`,
    pembahasan: `Pembahasan mengenai "${titleInput}" dimulai dari definisi umum serta ruang lingkupnya dalam bidang ${bidang}. Pada bagian ini, kamu dapat menambahkan penjelasan dari buku pelajaran atau sumber terpercaya.\n\nSelanjutnya, bahas secara rinci poin-poin utama${fokusText} beserta contoh nyata atau studi kasus agar isi makalah semakin jelas, seimbang, dan mudah dipahami.`,
    kesimpulan: `Berdasarkan pembahasan di atas, dapat disimpulkan bahwa ${titleInput} memiliki peran penting dalam bidang ${bidang} dan memerlukan pemahaman serta penerapan yang tepat.`,
    saran: `Pembaca diharapkan dapat memperdalam pemahaman mengenai ${titleInput} melalui berbagai sumber bacaan resmi serta menerapkannya secara bijak dalam kehidupan sehari-hari.`,
    pustaka: `[Nama Penulis]. (Tahun). [Judul Buku atau Artikel terkait ${titleInput}]. [Kota]: [Penerbit].\n[Lembaga Resmi]. (Tahun). [Judul Panduan atau Sumber Online].`
  };

  fields.forEach((key) => {
    if (draft[key] !== undefined) {
      document.getElementById("inp-" + key).value = draft[key];
    }
  });

  renderPreview();
  showToast("Kerangka otomatis berhasil dibuat!");
}

// Event Listener Input Real-time
fields.forEach((key) => {
  const el = document.getElementById("inp-" + key);
  if (el) {
    el.addEventListener("input", renderPreview);
  }
});

// Perbarui teks prompt jika dibuka
["quick-judul", "quick-bidang", "quick-jenis", "quick-kata-kunci"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById("prompt-output").value = buildPromptText();
  });
});

// Tombol Buat Kerangka Otomatis (dengan modal konfirmasi kustom)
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

// Tombol Contoh (dengan modal konfirmasi kustom)
document.getElementById("btn-contoh").addEventListener("click", () => {
  if (hasExistingContent()) {
    openConfirmModal(
      "Muat Data Contoh?",
      "Isi makalah yang sedang kamu edit akan diganti dengan data contoh bawaan. Yakin ingin melanjutkan?",
      () => {
        setFormData(contohData);
        showToast("Data contoh berhasil dimuat.");
      }
    );
  } else {
    setFormData(contohData);
    showToast("Data contoh berhasil dimuat.");
  }
});

// Tombol Salin Prompt untuk AI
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

// Tombol Lihat Prompt
document.getElementById("btn-toggle-prompt").addEventListener("click", () => {
  const box = document.getElementById("prompt-preview-box");
  const btn = document.getElementById("btn-toggle-prompt");
  document.getElementById("prompt-output").value = buildPromptText();
  box.classList.toggle("hidden");
  btn.textContent = box.classList.contains("hidden") ? "Lihat Prompt" : "Sembunyikan Prompt";
});

// Tombol Cetak / PDF
document.getElementById("btn-cetak").addEventListener("click", () => window.print());

// Modal event listeners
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

// Pengalih Tab Mobile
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

// Muat data awal
setFormData(contohData);
document.getElementById("prompt-output").value = buildPromptText();
