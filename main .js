let stokKoperasi = [
  "Buku Tulis",
  "Pulpen",
  "Sabun Mandi",
  "Pensil",
  "Penghapus",
  "Penggaris",
];
console.log("1. Stok Awal Koperasi:");
console.log(stokKoperasi);
console.log("----------------------------------------------------------------");

stokKoperasi.push("Tipe-X", "Rautan");
stokKoperasi.unshift("Susu Kotak (Promo)");

console.log("2. Stok Setelah Restock (Barang Reguler & Promo):");
console.log(stokKoperasi);
console.log("----------------------------------------------------------------");

let barangTerjual = stokKoperasi.shift();
console.log(
  "3a. Barang terjual habis dan dihapus dari etalase: " + barangTerjual,
);

let barangRusak = stokKoperasi.pop();
console.log("3b. Barang rusak dan ditarik dari gudang: " + barangRusak);

console.log("Stok setelah pengurangan barang habis/rusak:");
console.log(stokKoperasi);
console.log("----------------------------------------------------------------");

let indeksSalah = 3;
stokKoperasi.splice(indeksSalah, 1, "Pensil 2B");

console.log("4. Stok Setelah Koreksi Kesalahan Input:");
console.log(stokKoperasi);
console.log("----------------------------------------------------------------");

let posisiTengah = Math.floor(stokKoperasi.length / 2);
stokKoperasi.splice(posisiTengah, 0, "Keripik Singkong (Konsinyasi)");

console.log("5. Stok Setelah Barang Konsinyasi Disisipkan di Tengah:");
console.log(stokKoperasi);
console.log("----------------------------------------------------------------");

console.log("6. Hasil Fitur Pencarian Barang:");

let apakahTersedia = stokKoperasi.includes("Sabun Mandi");
if (apakahTersedia) {
  console.log("- Status Sabun Mandi: Tersedia");
} else {
  console.log("- Status Sabun Mandi: Tidak tersedia");
}

let indeksPulpen = stokKoperasi.indexOf("Pulpen");
if (indeksPulpen !== -1) {
  console.log("- Barang 'Pulpen' ditemukan pada indeks ke-" + indeksPulpen);
} else {
  console.log("- Barang tidak ditemukan di rak");
}
console.log("----------------------------------------------------------------");

let laporanMingguan = stokKoperasi.slice(0, 3);

console.log("7. Laporan Mingguan (3 Barang Teratas):");
console.log(laporanMingguan);
console.log(
  "(Verifikasi) Jumlah barang di stokKoperasi asli tetap: " +
    stokKoperasi.length +
    " barang",
);
console.log("----------------------------------------------------------------");

console.log("8. DAFTAR SELURUH STOK AKHIR KOPERASI:");
for (let i = 0; i < stokKoperasi.length; i++) {
  let nomor = i + 1;
  console.log(nomor + ". " + stokKoperasi[i]);
}
console.log("----------------------------------------------------------------");

let teksPesanWhatsApp =
  "Halo Supplier, berikut daftar barang yang ingin kami restock ulang:\n- " +
  stokKoperasi.join("\n- ");

console.log("9. TANTANGAN MANDIRI - Format Pesan Digital Kirim ke Supplier:");
console.log(teksPesanWhatsApp);
