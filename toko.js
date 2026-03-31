const WA_NUMBER = '628979336227'; // ⚠️ Ganti nomor WA toko (format: 628xxx)

// ===== DATA PRODUK =====
const products = [
  { id:1, nama:'Brownies Matcha',       emoji:'🍫', harga:60000, kat:'brownies', desc:'Brownies lembut dengan rasa matcha premium yang khas.',    badge:'Best Seller' },
  { id:2, nama:'Cookies Choco Chip',    emoji:'🍪', harga:45000, kat:'cookies',  desc:'Crispy di luar, chewy di dalam. Penuh choco chip.',         badge:'Best Seller' },
  { id:3, nama:'Cookies Greentea',      emoji:'🌿', harga:45000, kat:'cookies',  desc:'Perpaduan cookies renyah dengan aroma greentea segar.',     badge:'New' },
  { id:4, nama:'Brownies Oreo',         emoji:'🧁', harga:50000, kat:'brownies', desc:'Brownies fudgy dengan topping oreo yang crunchy.',          badge:'' },
  { id:5, nama:'Cookies Salted Caramel',emoji:'🍯', harga:45000, kat:'cookies',  desc:'Manis gurih dengan sentuhan karamel asin yang adiktif.',    badge:'' },
  { id:6, nama:'Brownies Red Velvet',   emoji:'❤️', harga:65000, kat:'brownies', desc:'Brownies merah cantik dengan cream cheese frosting.',       badge:'New' },
  { id:7, nama:'Bundle Cookies 3in1',   emoji:'🎁', harga:120000,kat:'bundle',   desc:'3 varian cookies favorit dalam 1 box cantik. Cocok buat hampers!', badge:'Hemat' },
  { id:8, nama:'Bundle Brownies Mix',   emoji:'🎀', harga:150000,kat:'bundle',   desc:'Matcha + Oreo + Red Velvet dalam 1 box premium.',           badge:'Hemat' },
];

// ===== CART =====
let cart = [];

function fmt(n) { return 'Rp ' + n.toLocaleString('id-ID'); }

// ===== RENDER MENU =====
function renderMenu(kat = 'semua') {
  const grid = document.getElementById('menuGrid');
  const filtered = kat === 'semua' ? products : products.filter(p => p.kat === kat);

  grid.innerHTML = filtered.map(p => `
    <div class="menu-card">
      <div class="menu-card-img">
        ${p.emoji}
        ${p.badge ? `<div class="menu-badge ${p.badge==='New'?'new':''}">${p.badge}</div>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${p.nama}</div>
        <div class="menu-card-desc">${p.desc}</div>
        <div class="menu-card-price">${fmt(p.harga)}</div>
        <div class="menu-card-actions">
          <button class="btn-keranjang" onclick="addCart(${p.id})">🛒 Keranjang</button>
          <button class="btn-wa-card"   onclick="orderWALangsung(${p.id})">💬 WA</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== KATEGORI TABS =====
document.querySelectorAll('.kat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.kat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.kat);
  });
});

// ===== CART FUNCTIONS =====
function addCart(id) {
  const p = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCart();
  showToast(`${p.emoji} ${p.nama} ditambahkan!`);
}

function removeCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeCart(id);
  else { updateCart(); renderCart(); }
}

function updateCart() {
  const total = cart.reduce((s, x) => s + x.qty, 0);
  document.getElementById('cartCount').textContent = total;
  renderCart();
}

function renderCart() {
  const el = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    el.innerHTML = '<div class="cart-empty">Keranjang masih kosong 🍪</div>';
    footer.style.display = 'none';
    return;
  }

  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.nama}</div>
        <div class="ci-price">${fmt(item.harga)}</div>
      </div>
      <div class="ci-qty">
        <button onclick="changeQty(${item.id}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, +1)">+</button>
      </div>
    </div>
  `).join('');

  const totalHarga = cart.reduce((s, x) => s + x.harga * x.qty, 0);
  document.getElementById('cartTotal').textContent = fmt(totalHarga);
  footer.style.display = 'block';
}

// ===== TOGGLE CART =====
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

// ===== CHECKOUT VIA WA =====
function checkout() {
  if (cart.length === 0) return;
  const lines = cart.map(x => `• ${x.nama} x${x.qty} = ${fmt(x.harga * x.qty)}`).join('\n');
  const total = cart.reduce((s, x) => s + x.harga * x.qty, 0);
  const pesan = `Halo More Leaf! 🍪\n\nSaya mau pesan:\n${lines}\n\n*Total: ${fmt(total)}*\n\nMohon konfirmasi ya, terima kasih!`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`, '_blank');
}

// ===== ORDER LANGSUNG WA =====
function orderWALangsung(id) {
  const p = products.find(x => x.id === id);
  const pesan = `Halo More Leaf! 🍪\n\nSaya mau pesan:\n• *${p.nama}*\nHarga: ${fmt(p.harga)}\n\nMohon konfirmasi ketersediaan stok ya, terima kasih!`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`, '_blank');
}

// ===== COPY PROMO CODE =====
function copyCode() {
  navigator.clipboard.writeText('LEAFDAY10').then(() => {
    document.getElementById('copyHint').textContent = '✅ Kode berhasil dicopy!';
    showToast('Kode LEAFDAY10 berhasil dicopy! 🎉');
    setTimeout(() => {
      document.getElementById('copyHint').textContent = 'Klik untuk copy!';
    }, 3000);
  });
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== FOOTER WA LINK =====
document.getElementById('footerWA').href =
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo More Leaf! Saya mau tanya-tanya soal produk 🍪')}`;

// ===== INIT =====
renderMenu();
