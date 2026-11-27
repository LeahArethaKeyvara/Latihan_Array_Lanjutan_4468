const daftarBarang = [
  "Buku Tulis",
  "Pensil",
  "Penghapus",
  "Spidol"
];

const barangBaru = "Pulpen";
const barangDicari = "Penghapus";
const barangDihapus = "Spidol";

// Tahap 1 - Menampilkan data awal
console.log("=== PENGELOLAAN PERLENGKAPAN KELAS ===");
for (let i = 0; i < daftarBarang.length; i++) {
  // Perulangan data awal
}
console.log("Jumlah barang awal:", daftarBarang.length);
console.log("");

// Tahap 2 - Menambahkan barang
console.log("[Tambah Barang]");
if (barangBaru !== "") {
  daftarBarang.push(barangBaru);
  console.log(barangBaru + " berhasil ditambahkan.");
} else {
  console.log("Nama barang tidak boleh kosong.");
}
console.log("");

// Tahap 3 - Mencari barang
console.log("[Pencarian Barang]");
if (daftarBarang.includes(barangDicari)) {
  const indeksCari = daftarBarang.indexOf(barangDicari);
  console.log(barangDicari + " ditemukan pada indeks " + indeksCari + ".");
} else {
  console.log(barangDicari + " tidak tersedia.");
}
console.log("");

// Tahap 4 - Menghapus barang
console.log("[Hapus Barang]");
const indeksHapus = daftarBarang.indexOf(barangDihapus);
if (indeksHapus !== -1) {
  daftarBarang.splice(indeksHapus, 1);
  console.log(barangDihapus + " berhasil dihapus.");
} else {
  console.log(barangDihapus + " tidak dapat dihapus karena tidak ditemukan.");
}
console.log("");

// Tahap 5 - Menampilkan hasil akhir
console.log("=== DAFTAR BARANG TERBARU ===");
if (daftarBarang.length === 0) {
  console.log("Daftar barang kosong.");
} else {
  for (let i = 0; i < daftarBarang.length; i++) {
    console.log((i + 1) + ". " + daftarBarang[i]);
  }
}
console.log("Total barang:", daftarBarang.length);