const DEFAULT_DATA = {
  products: [
    {
      id: 1,
      sku: 'PRD-001',
      name: 'Kemeja Batik Cap Tasik',
      category: 'Kemeja',
      price: 185000,
      storeStock: 24,
      onlineStock: 18,
      image: 'img/produk-1.jpeg'
    },
    {
      id: 2,
      sku: 'PRD-002',
      name: 'Kemeja Batik Cap Garut',
      category: 'Kemeja',
      price: 220000,
      storeStock: 15,
      onlineStock: 12,
      image: 'img/produk-2.jpeg'
    },
    {
      id: 3,
      sku: 'PRD-003',
      name: 'Outer Tenun Batik Modern',
      category: 'Outer',
      price: 310000,
      storeStock: 6,
      onlineStock: 4,
      image: 'img/produk-3.jpeg'
    },
    {
      id: 4,
      sku: 'PRD-004',
      name: 'Outer Batik Garut',
      category: 'Outer',
      price: 95000,
      storeStock: 40,
      onlineStock: 35,
      image: 'img/produk-4.jpeg'
    },
    {
      id: 5,
      sku: 'PRD-005',
      name: 'Batik Ciamis',
      category: 'Aksesoris',
      price: 145000,
      storeStock: 9,
      onlineStock: 3,
      image: 'img/produk-5.jpeg'
    },
    {
      id: 6,
      sku: 'PRD-006',
      name: 'Batik Garut',
      category: 'Aksesoris',
      price: 75000,
      storeStock: 19,
      onlineStock: 14,
      image: 'img/produk-6.jpeg'
    }
  ],

  orders: [
    {
      id: 'ORD-1024',
      customer: 'Nadia Putri',
      phone: '0812-3456-7890',
      address: 'Jl. Melati No. 14, Bandung',
      method: 'COD',
      status: 'Menunggu Konfirmasi',
      courier: 'J&T Express',
      resi: '-',
      date: '05 Des 2026',
      items: [
        { name: 'Kemeja Batik Parang Klasik', qty: 1, price: 185000 }
      ]
    },
    {
      id: 'ORD-1023',
      customer: 'Rizky Pratama',
      phone: '0857-9988-1122',
      address: 'Komp. Griya Asri Blok B2, Jakarta',
      method: 'QRIS',
      status: 'Dikemas',
      courier: 'SiCepat',
      resi: 'SC-8829104',
      date: '05 Des 2026',
      items: [
        { name: 'Outer Tenun Batik Modern', qty: 1, price: 310000 }
      ]
    },
    {
      id: 'ORD-1022',
      customer: 'Siti Aminah',
      phone: '0813-7766-5544',
      address: 'Jl. Diponegoro No. 88, Surabaya',
      method: 'COD',
      status: 'Dikirim',
      courier: 'JNE Reguler',
      resi: 'JNE-9910293',
      date: '04 Des 2026',
      items: [
        { name: 'Celana Chino Slim Fit', qty: 2, price: 220000 }
      ]
    }
  ],

  customerCart: [],

  posCart: [
    { productId: 1, name: 'Kemeja Batik Parang Klasik', qty: 1, price: 185000 },
    { productId: 4, name: 'Kaos Polos Heavyweight', qty: 2, price: 95000 }
  ],

  salesHistory: [
    { id: 'TRX-891', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 375000, status: 'Lunas', date: '05 Des 2026' },
    { id: 'ORD-1022', channel: 'Online (COD)', customer: 'Siti Aminah', total: 440000, status: 'Dikirim', date: '04 Des 2026' },
    { id: 'TRX-890', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 220000, status: 'Lunas', date: '04 Des 2026' }
  ],

  users: [
    { id: 1, name: 'Pemilik Rizki Batik', email: 'owner', role: 'Pemilik', status: 'Aktif' },
    { id: 2, name: 'Admin Online', email: 'admin', role: 'Admin Online', status: 'Aktif' },
    { id: 3, name: 'Kasir Toko', email: 'kasir', role: 'Kasir', status: 'Aktif' }
  ],

  selectedProductId: 1,
  selectedOrderId: 'ORD-1024',
  lastReceipt: null
};

const DEFAULT_DATA = {
  products: [
    {
      id: 1,
      sku: 'PRD-001',
      name: 'Kemeja Batik Cap Tasik',
      category: 'Kemeja',
      price: 185000,
      storeStock: 24,
      onlineStock: 18,
      image: 'img/produk-1.jpeg'
    },
    {
      id: 2,
      sku: 'PRD-002',
      name: 'Kemeja Batik Cap Garut',
      category: 'Kemeja',
      price: 220000,
      storeStock: 15,
      onlineStock: 12,
      image: 'img/produk-2.jpeg'
    },
    {
      id: 3,
      sku: 'PRD-003',
      name: 'Outer Tenun Batik Modern',
      category: 'Outer',
      price: 310000,
      storeStock: 6,
      onlineStock: 4,
      image: 'img/produk-3.jpeg'
    },
    {
      id: 4,
      sku: 'PRD-004',
      name: 'Outer Batik Garut',
      category: 'Outer',
      price: 95000,
      storeStock: 40,
      onlineStock: 35,
      image: 'img/produk-4.jpeg'
    },
    {
      id: 5,
      sku: 'PRD-005',
      name: 'Batik Ciamis',
      category: 'Aksesoris',
      price: 145000,
      storeStock: 9,
      onlineStock: 3,
      image: 'img/produk-5.jpeg'
    },
    {
      id: 6,
      sku: 'PRD-006',
      name: 'Batik Garut',
      category: 'Aksesoris',
      price: 75000,
      storeStock: 19,
      onlineStock: 14,
      image: 'img/produk-6.jpeg'
    }
  ],

  orders: [
    {
      id: 'ORD-1024',
      customer: 'Nadia Putri',
      phone: '0812-3456-7890',
      address: 'Jl. Melati No. 14, Bandung',
      method: 'COD',
      status: 'Menunggu Konfirmasi',
      courier: 'J&T Express',
      resi: '-',
      date: '05 Des 2026',
      items: [
        { name: 'Kemeja Batik Parang Klasik', qty: 1, price: 185000 }
      ]
    },
    {
      id: 'ORD-1023',
      customer: 'Rizky Pratama',
      phone: '0857-9988-1122',
      address: 'Komp. Griya Asri Blok B2, Jakarta',
      method: 'QRIS',
      status: 'Dikemas',
      courier: 'SiCepat',
      resi: 'SC-8829104',
      date: '05 Des 2026',
      items: [
        { name: 'Outer Tenun Batik Modern', qty: 1, price: 310000 }
      ]
    },
    {
      id: 'ORD-1022',
      customer: 'Siti Aminah',
      phone: '0813-7766-5544',
      address: 'Jl. Diponegoro No. 88, Surabaya',
      method: 'COD',
      status: 'Dikirim',
      courier: 'JNE Reguler',
      resi: 'JNE-9910293',
      date: '04 Des 2026',
      items: [
        { name: 'Celana Chino Slim Fit', qty: 2, price: 220000 }
      ]
    }
  ],

  customerCart: [],

  posCart: [
    { productId: 1, name: 'Kemeja Batik Parang Klasik', qty: 1, price: 185000 },
    { productId: 4, name: 'Kaos Polos Heavyweight', qty: 2, price: 95000 }
  ],

  salesHistory: [
    { id: 'TRX-891', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 375000, status: 'Lunas', date: '05 Des 2026' },
    { id: 'ORD-1022', channel: 'Online (COD)', customer: 'Siti Aminah', total: 440000, status: 'Dikirim', date: '04 Des 2026' },
    { id: 'TRX-890', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 220000, status: 'Lunas', date: '04 Des 2026' }
  ],

  users: [
    { id: 1, name: 'Pemilik Rizki Batik', email: 'owner', role: 'Pemilik', status: 'Aktif' },
    { id: 2, name: 'Admin Online', email: 'admin', role: 'Admin Online', status: 'Aktif' },
    { id: 3, name: 'Kasir Toko', email: 'kasir', role: 'Kasir', status: 'Aktif' }
  ],

  selectedProductId: 1,
  selectedOrderId: 'ORD-1024',
  lastReceipt: null
};

function getDB() {
  const raw = localStorage.getItem('stoksync_db');
  if (!raw) {
    localStorage.setItem('stoksync_db', JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
  const parsed = JSON.parse(raw);
  if (!parsed.customerCart) parsed.customerCart = [];
  return parsed;
}

function saveDB(db) {
  localStorage.setItem('stoksync_db', JSON.stringify(db));
}

const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

function badgeHtml(status) {
  if (['Lunas', 'Selesai', 'Aman', 'Aktif'].includes(status)) {
    return `<span class="badge badge-success">${status}</span>`;
  }
  if (['Dikemas', 'Dikirim', 'Menipis'].includes(status)) {
    return `<span class="badge badge-warn">${status}</span>`;
  }
  if (['Belum Bayar'].includes(status)) {
    return `<span class="badge badge-danger">${status}</span>`;
  }
  return `<span class="badge badge-indigo">${status}</span>`;
}

// ==========================================
// POP-UP KONFIRMASI LOGOUT (UNTUK SEMUA PERAN)
// ==========================================
function openLogoutModal() {
  let modal = document.getElementById('logoutConfirmModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'logoutConfirmModal';
    modal.className = 'logout-modal-overlay';
    modal.innerHTML = `
      <div class="logout-modal-box">
        <h3>Konfirmasi Keluar</h3>
        <p>Apakah Anda yakin ingin keluar dari sesi akun Rizki Batik dan kembali ke halaman login?</p>
        <div class="logout-modal-actions">
          <button class="btn btn-outline" onclick="closeLogoutModal()">Batal</button>
          <button class="btn btn-primary" onclick="confirmLogout()">Ya, Logout</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLogoutModal();
    });
    document.body.appendChild(modal);
  }
  modal.classList.add('show');
}

function closeLogoutModal() {
  const modal = document.getElementById('logoutConfirmModal');
  if (modal) modal.classList.remove('show');
}

function confirmLogout() {
  localStorage.removeItem('stoksync_current_user');
  window.location.href = '01-login.html';
}

const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

function badgeHtml(status) {
  if (['Lunas', 'Selesai', 'Aman', 'Aktif'].includes(status)) {
    return `<span class="badge badge-success">${status}</span>`;
  }
  if (['Dikemas', 'Dikirim', 'Menipis'].includes(status)) {
    return `<span class="badge badge-warn">${status}</span>`;
  }
  if (['Belum Bayar'].includes(status)) {
    return `<span class="badge badge-danger">${status}</span>`;
  }
  return `<span class="badge badge-indigo">${status}</span>`;
}

// ==========================================
// POP-UP KONFIRMASI LOGOUT (UNTUK SEMUA PERAN)
// ==========================================
function openLogoutModal() {
  let modal = document.getElementById('logoutConfirmModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'logoutConfirmModal';
    modal.className = 'logout-modal-overlay';
    modal.innerHTML = `
      <div class="logout-modal-box">
        <h3>Konfirmasi Keluar</h3>
        <p>Apakah Anda yakin ingin keluar dari sesi akun Rizki Batik dan kembali ke halaman login?</p>
        <div class="logout-modal-actions">
          <button class="btn btn-outline" onclick="closeLogoutModal()">Batal</button>
          <button class="btn btn-primary" onclick="confirmLogout()">Ya, Logout</button>
        </div>
      </div>
    `;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLogoutModal();
    });
    document.body.appendChild(modal);
  }
  modal.classList.add('show');
}

function closeLogoutModal() {
  const modal = document.getElementById('logoutConfirmModal');
  if (modal) modal.classList.remove('show');
}

function confirmLogout() {
  localStorage.removeItem('stoksync_current_user');
  window.location.href = '01-login.html';
}
