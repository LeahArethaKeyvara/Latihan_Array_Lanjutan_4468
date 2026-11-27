const daftarBuku = [
  "HTML Dasar",
  "CSS Dasar",
  "JavaScript Dasar",
  "PHP Dasar"
];

console.log("=== DAFTAR BUKU AWAL ===");
console.log(daftarBuku);
console.log("");

const indeksCss = daftarBuku.indexOf("CSS Dasar");
if (indeksCss !== -1) {
  daftarBuku.splice(indeksCss, 1, "CSS Modern");
}

const indeksJs = daftarBuku.indexOf("JavaScript Dasar");
if (indeksJs !== -1) {
  daftarBuku.splice(indeksJs + 1, 0, "Git Dasar");
}

const indeksPhp = daftarBuku.indexOf("PHP Dasar");
if (indeksPhp !== -1) {
  daftarBuku.splice(indeksPhp, 1);
}

console.log("=== DAFTAR BUKU SETELAH PERUBAHAN ===");
console.log(daftarBuku);
console.log("Jumlah buku tersisa:", daftarBuku.length);