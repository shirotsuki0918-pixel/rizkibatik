const DEFAULT_DATA = {
  products: [
    { id: 1, sku: 'PRD-001', name: 'Kemeja Linen Oversize', category: 'Atasan', price: 185000, storeStock: 24, onlineStock: 18, emoji: '👔' },
    { id: 2, sku: 'PRD-002', name: 'Celana Chino Slim Fit', category: 'Bawahan', price: 220000, storeStock: 15, onlineStock: 12, emoji: '👖' },
    { id: 3, sku: 'PRD-003', name: 'Jaket Harrington Kanvas', category: 'Outer', price: 310000, storeStock: 6, onlineStock: 4, emoji: '🧥' },
    { id: 4, sku: 'PRD-004', name: 'Kaos Polos Heavyweight', category: 'Atasan', price: 95000, storeStock: 40, onlineStock: 35, emoji: '👕' },
    { id: 5, sku: 'PRD-005', name: 'Tas Selempang Cordura', category: 'Aksesoris', price: 145000, storeStock: 9, onlineStock: 3, emoji: '👜' },
    { id: 6, sku: 'PRD-006', name: 'Topi Baseball Twill', category: 'Aksesoris', price: 75000, storeStock: 19, onlineStock: 14, emoji: '🧢' }
  ],
  orders: [
    { id: 'ORD-1024', customer: 'Nadia Putri', phone: '0812-3456-7890', address: 'Jl. Melati No. 14, Bandung', method: 'COD', status: 'Menunggu Konfirmasi', courier: 'J&T Express', resi: '-', date: '30 Nov 2026', items: [{ name: 'Kemeja Linen Oversize', qty: 1, price: 185000 }] },
    { id: 'ORD-1023', customer: 'Rizky Pratama', phone: '0857-9988-1122', address: 'Komp. Griya Asri Blok B2, Jakarta', method: 'Transfer Bank', status: 'Dikemas', courier: 'SiCepat', resi: 'SC-8829104', date: '30 Nov 2026', items: [{ name: 'Jaket Harrington Kanvas', qty: 1, price: 310000 }] },
    { id: 'ORD-1022', customer: 'Siti Aminah', phone: '0813-7766-5544', address: 'Jl. Diponegoro No. 88, Surabaya', method: 'COD', status: 'Dikirim', courier: 'JNE Reguler', resi: 'JNE-9910293', date: '29 Nov 2026', items: [{ name: 'Celana Chino Slim Fit', qty: 2, price: 220000 }] }
  ],
  posCart: [
    { productId: 1, name: 'Kemeja Linen Oversize', qty: 1, price: 185000 },
    { productId: 4, name: 'Kaos Polos Heavyweight', qty: 2, price: 95000 }
  ],
  salesHistory: [
    { id: 'TRX-891', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 375000, status: 'Lunas', date: '30 Nov 2026' },
    { id: 'ORD-1022', channel: 'Online (COD)', customer: 'Siti Aminah', total: 440000, status: 'Dikirim', date: '29 Nov 2026' },
    { id: 'TRX-890', channel: 'Kasir Toko', customer: 'Walk-in Customer', total: 220000, status: 'Lunas', date: '29 Nov 2026' }
  ],
  users: [
    { id: 1, name: 'Budi Santoso', email: 'pemilik@stoksync.id', role: 'Pemilik', status: 'Aktif' },
    { id: 2, name: 'Rina Marlina', email: 'admin@stoksync.id', role: 'Admin Online', status: 'Aktif' },
    { id: 3, name: 'Deni Kurniawan', email: 'kasir@stoksync.id', role: 'Kasir', status: 'Aktif' }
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
  return JSON.parse(raw);
}

function saveDB(db) {
  localStorage.setItem('stoksync_db', JSON.stringify(db));
}

const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

function badgeHtml(status) {
  if (['Lunas', 'Selesai', 'Aman', 'Aktif'].includes(status)) return `<span class="badge badge-success">${status}</span>`;
  if (['Dikemas', 'Dikirim', 'Menipis'].includes(status)) return `<span class="badge badge-warn">${status}</span>`;
  return `<span class="badge badge-indigo">${status}</span>`;
}
