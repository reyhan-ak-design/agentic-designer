#!/usr/bin/env node
// fake-data — realistic Indonesian sample data for screens and prototypes (deterministic with --seed).
//   node fake-data.mjs <people|transactions|accounts|merchants|addresses|goals|notes> [--n 8] [--seed 7] [--json]
const args = process.argv.slice(2); const kind = args[0] || 'people'; const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
let seed = Number(opt('seed') || 7); const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); const pick = a => a[Math.floor(rnd() * a.length)];
const n = Number(opt('n') || 8);
const first = ['Rizky', 'Putri', 'Dimas', 'Ayu', 'Fajar', 'Nadia', 'Bagus', 'Siti', 'Aditya', 'Dewi', 'Rahmat', 'Intan', 'Yoga', 'Maya', 'Arif', 'Larasati', 'Hendra', 'Citra'];
const last = ['Pratama', 'Wijaya', 'Saputra', 'Lestari', 'Hidayat', 'Kusuma', 'Santoso', 'Nugroho', 'Rahmawati', 'Siregar', 'Hutapea', 'Wibowo', 'Halim', 'Setiawan'];
const banks = ['BCA', 'Mandiri', 'BNI', 'BRI', 'BSI', 'CIMB Niaga', 'Permata', 'Danamon', 'BTN', 'OCBC'];
const cities = ['Jakarta Selatan', 'Bandung', 'Surabaya', 'Yogyakarta', 'Medan', 'Makassar', 'Denpasar', 'Semarang', 'Malang', 'Balikpapan'];
const streets = ['Jl. Sudirman', 'Jl. Gatot Subroto', 'Jl. Diponegoro', 'Jl. Pemuda', 'Jl. Ahmad Yani', 'Jl. Merdeka', 'Jl. Asia Afrika'];
const merchants = ['Warung Bu Sri', 'Apotek Sehat Sentosa', 'Toko Bangunan Sinar Jaya', 'Bengkel Motor Rizki', 'Laundry Kilat 24', 'Sate Pak Kumis', 'Pasar Santa', 'Fotokopi Abadi', 'Bakmi Ayam Akong', 'Klinik Gigi Senyum', 'Toko Kue Lestari', 'Parkir Blok M', 'PDAM', 'PLN Token', 'BPJS Kesehatan', 'Iuran RT 05', 'Les Piano Ibu Ratna', 'Pertamina Fatmawati', 'Tukang Cukur Mas Edi', 'Kantin Kantor Lt. 3'];
const goals = ['DP rumah', 'Biaya sekolah anak', 'Servis motor', 'Umrah orang tua', 'Laptop kerja', 'Nikahan adik', 'Renovasi dapur', 'Modal usaha', 'Vaksin kucing', 'Sewa kos 6 bulan', 'Kacamata baru', 'Kursus desain'];
const notes = ['Bayar arisan Mei', 'Ganti uang bensin', 'Patungan kado Pak Budi', 'Uang kas futsal', 'Cicilan HP ke Rina', 'Ongkos tukang', 'Sumbangan masjid', 'Bayar les Raka'];
const rp = v => 'Rp' + (Math.round(v / 500) * 500).toLocaleString('id-ID'); const pad = (x, l) => String(x).padStart(l, '0');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const date = () => { const d = 1 + Math.floor(rnd() * 28), m = Math.floor(rnd() * 12); return `${d} ${MON[m]} 2026`; }; const time = () => `${pad(7 + Math.floor(rnd() * 15), 2)}.${pad(Math.floor(rnd() * 60), 2)} WIB`;
const person = () => { const f = pick(first), l = pick(last); return { name: `${f} ${l}`, initials: f[0] + l[0], phone: `+62 8${pick(['12', '13', '21', '57', '77', '81', '95'])}-${pad(Math.floor(rnd() * 1e4), 4)}-${pad(Math.floor(rnd() * 1e4), 4)}`, email: `${f}.${l}`.toLowerCase() + '@' + pick(['gmail.com', 'yahoo.co.id', 'outlook.com']) }; };
const gen = { people: person,
  accounts: () => ({ holder: person().name, bank: pick(banks), number: `${pad(Math.floor(rnd() * 1e4), 4)} •••• ${pad(Math.floor(rnd() * 1e4), 4)}`, balance: rp(50000 + rnd() * 25e6) }),
  transactions: () => { const out = rnd() < 0.7; const v = out ? 15000 + rnd() * 900000 : 250000 + rnd() * 9e6; return { title: out ? pick(merchants) : `Transfer dari ${person().name}`, amount: (out ? '-' : '+') + rp(v), date: date(), time: time(), status: pick(['Berhasil', 'Berhasil', 'Berhasil', 'Diproses', 'Gagal']), ref: 'TRX' + pad(Math.floor(rnd() * 1e10), 10) }; },
  goals: () => { const target = (2 + Math.floor(rnd() * 28)) * 1e6; const pct = 5 + Math.floor(rnd() * 90); return { goal: pick(goals), saved: rp(target * pct / 100), target: rp(target), pct: pct + '%' }; },
  notes: () => ({ note: pick(notes) }),
  merchants: () => ({ name: pick(merchants), category: pick(['F&B', 'Belanja', 'Transportasi', 'Tagihan', 'Pulsa & Data']), nmid: 'ID' + pad(Math.floor(rnd() * 1e13), 13) }),
  addresses: () => ({ street: `${pick(streets)} No. ${1 + Math.floor(rnd() * 200)}`, city: pick(cities), postal: pad(10000 + Math.floor(rnd() * 89999), 5) }) };
if (!gen[kind]) { console.error('kinds: ' + Object.keys(gen).join(', ')); process.exit(2); }
const rows = Array.from({ length: n }, gen[kind]);
console.log(args.includes('--json') ? JSON.stringify(rows, null, 1) : rows.map(r => Object.values(r).join(' · ')).join('\n'));
