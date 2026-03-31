// ===== AUTH GUARD =====
const WA_NUMBER = '6281234567890'; // ⚠️ Ganti dengan nomor WA toko (format: 628xxx tanpa +)

if (sessionStorage.getItem('ml_logged') !== 'true') {
  window.location.href = 'index.html';
}

const savedUser = sessionStorage.getItem('ml_user') || 'Admin';
const sidebarUser = document.getElementById('sidebarUser');
if (sidebarUser) sidebarUser.textContent = savedUser;

function doLogout() {
  if (confirm('Yakin mau logout?')) {
    sessionStorage.removeItem('ml_logged');
    sessionStorage.removeItem('ml_user');
    window.location.href = 'index.html';
  }
}

// ===== WHATSAPP ORDER =====
function orderWA(nama, harga) {
  const pesan = `Halo More Leaf! 🍪\n\nSaya mau pesan:\n*${nama}*\nHarga: ${harga}\n\nMohon konfirmasi ketersediaan stok ya, terima kasih!`;
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
  window.open(url, '_blank');
}

// ===== NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');
const pageSub = document.getElementById('page-sub');

const pageMeta = {
  dashboard:  { title: 'Dashboard',   sub: 'Selamat datang kembali 👋' },
  products:   { title: 'Produk',      sub: 'Kelola menu cookies & brownies kamu 🍪' },
  orders:     { title: 'Pesanan',     sub: 'Pantau semua pesanan masuk 📦' },
  customers:  { title: 'Pelanggan',   sub: 'Daftar pelanggan setia kamu 👥' },
  promo:      { title: 'Promo',       sub: 'Atur diskon & kode promo 🎁' },
};

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const target = item.dataset.page;

    navItems.forEach(n => n.classList.remove('active'));
    item.classList.add('active');

    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + target).classList.add('active');

    pageTitle.textContent = pageMeta[target].title;
    pageSub.textContent   = pageMeta[target].sub;
  });
});

// ===== CHART =====
const ctx = document.getElementById('salesChart').getContext('2d');

const labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const data   = [320000, 480000, 390000, 620000, 540000, 780000, 428000];

new Chart(ctx, {
  type: 'bar',
  data: {
    labels,
    datasets: [{
      label: 'Pendapatan (Rp)',
      data,
      backgroundColor: (ctx) => {
        const i = ctx.dataIndex;
        return i === 5 ? '#52b788' : '#d8f3dc';
      },
      borderRadius: 10,
      borderSkipped: false,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ' Rp ' + ctx.raw.toLocaleString('id-ID')
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Nunito', weight: '700' }, color: '#6b8f71' }
      },
      y: {
        grid: { color: '#e0ede4' },
        ticks: {
          font: { family: 'Nunito', weight: '700' },
          color: '#6b8f71',
          callback: v => 'Rp ' + (v / 1000) + 'k'
        }
      }
    }
  }
});

// ===== CHART TABS =====
document.querySelectorAll('.chart-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.chart-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== FILTER TABS =====
document.querySelectorAll('.filter-tabs .tab, .orders-filter .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const group = tab.closest('.filter-tabs, .orders-filter');
    group.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== MODAL =====
function openModal() {
  document.getElementById('modal').classList.add('open');
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modal')) {
    document.getElementById('modal').classList.remove('open');
  }
}

// ===== ANIMATE BARS ON LOAD =====
window.addEventListener('load', () => {
  document.querySelectorAll('.bs-bar').forEach(bar => {
    const w = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = w; }, 300);
  });
});
