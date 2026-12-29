const dataProduk = {
  1: {
    nama: "Contoh Akun ML",
    harga: "Rp50.000",
    gambar: ["produk_image/akun1.jpg"],
    deskripsi: `Rank: Mythic Immortal 128⭐
Skin: 120+ (Ada Skin Collector, Epic, Limited & KOF!)
Hero: Semua Hero Terbuka
Winrate Tinggi di Role Core & Roamer
Emblem Full Max
Bind: Moonton (aman dan bisa diganti)

Bonus: Ada diamond sisa 200
Jarang dipakai, dijual karena sudah tidak aktif main.`
  },
  2: {
    nama: "Produk Contoh 2",
    harga: "Rp120.000",
    gambar: ["produk_image/akun1.jpg"],
    deskripsi: "Contoh deskripsi produk digital kedua."
  },
  3: {
    nama: "Produk Contoh 3",
    harga: "Rp35.000",
    gambar: ["produk_image/akun1.jpg"],
    deskripsi: "Contoh deskripsi produk digital ketiga."
  },
  4: {
    nama: "Produk Contoh 4",
    harga: "Rp85.000",
    gambar: ["produk_image/akun1.jpg"],
    deskripsi: "Contoh deskripsi produk digital keempat."
  }
};

function toggleMenu() {
  const menu = document.querySelector('.dropdown-menu');
  if (!menu) return;
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

function lihatDetail(id) {
  window.location.href = `detail.html?id=${id}`;
}

function renderProduk() {
  const container = document.getElementById('produk');
  if (!container) return;

  container.innerHTML = '';
  Object.keys(dataProduk).forEach(id => {
    const p = dataProduk[id];
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => lihatDetail(id);
    card.innerHTML = `
      <img src="${p.gambar[0]}" alt="${p.nama}" onerror="this.src='produk_image/akun1.jpg'">
      <p>${p.nama}</p>
      <div class="price">${p.harga}</div>
    `;
    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProduk();

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const keyword = searchInput.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(keyword) ? '' : 'none';
      });
    });
  }
});
