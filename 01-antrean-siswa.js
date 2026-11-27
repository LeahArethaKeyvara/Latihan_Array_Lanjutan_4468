const antreanSiswa = ["Andi", "Budi", "Citra"];

console.log("=== ANTREAN AWAL ===");
console.log("Daftar antrean:", antreanSiswa);
console.log("Jumlah siswa:", antreanSiswa.length);
console.log("");

antreanSiswa.push("Deni");
console.log("Setelah 'Deni' ditambahkan ke akhir:", antreanSiswa);

antreanSiswa.unshift("Eka");
console.log("Setelah 'Eka' ditambahkan ke awal:", antreanSiswa);
console.log("");

const siswaPertamaDihapus = antreanSiswa.shift();
console.log("Siswa pertama yang dihapus:", siswaPertamaDihapus);
console.log("Antrean saat ini:", antreanSiswa);

const siswaTerakhirDihapus = antreanSiswa.pop();
console.log("Siswa terakhir yang dihapus:", siswaTerakhirDihapus);
console.log("");

console.log("=== ANTREAN AKHIR ===");
console.log("Daftar antrean akhir:", antreanSiswa);
console.log("Jumlah siswa tersisa:", antreanSiswa.length);