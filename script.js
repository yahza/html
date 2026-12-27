// ISI DATA PERUSAHAAN DI SINI
const KONTAK = {
  whatsapp: "", // format internasional tanpa + atau spasi, contoh: 62812xxxxxxx
  email: "",
  alamat: "",
  instagram: "" // nama akun tanpa @
};

const info = document.getElementById("info");
const addInfo = (label, value, href) => {
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = label;
  if (value && href) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = value;
    dd.append(a);
  } else dd.textContent = value || "Belum diisi";
  info.append(dt, dd);
};
addInfo("WhatsApp", KONTAK.whatsapp && "+" + KONTAK.whatsapp, "https://wa.me/" + KONTAK.whatsapp);
addInfo("Email", KONTAK.email, "mailto:" + KONTAK.email);
addInfo("Instagram", KONTAK.instagram && "@" + KONTAK.instagram, "https://instagram.com/" + KONTAK.instagram);
addInfo("Alamat", KONTAK.alamat);

const rooms = document.querySelectorAll(".plan button");
rooms.forEach((room) => room.addEventListener("click", () => {
  rooms.forEach((r) => r.setAttribute("aria-pressed", String(r === room)));
  document.getElementById("d-name").textContent = room.textContent;
  document.getElementById("d-text").textContent = room.dataset.text;
}));

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("status");
  if (!KONTAK.whatsapp) {
    status.textContent = "Pesan belum terkirim: nomor WhatsApp belum diisi di script.js.";
    return;
  }
  const d = new FormData(e.target);
  const text = `Halo Bali Huis, saya ${d.get("nama")}.\nKebutuhan: ${d.get("kebutuhan")}\nLokasi: ${d.get("lokasi") || "belum ada"}\n\n${d.get("pesan")}`;
  status.textContent = "WhatsApp dibuka. Tekan kirim di sana untuk mengirim pesan.";
  window.open(`https://wa.me/${KONTAK.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
