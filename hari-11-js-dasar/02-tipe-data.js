// 1. Variabel untuk lima tipe data
const teks = "Belajar JavaScript";
const angka = 25;
const benar = true;
let belumTerdefinisi;
const kosong = null;

console.log("String:", teks, "| typeof:", typeof teks);
console.log("Number:", angka, "| typeof:", typeof angka);
console.log("Boolean:", benar, "| typeof:", typeof benar);
console.log("Undefined:", belumTerdefinisi, "| typeof:", typeof belumTerdefinisi);
console.log("Null:", kosong, "| typeof:", typeof kosong);

// 2. Kalimat perkenalan dengan template literal
const nama = "Ramdani";
const umur = 24;
const kota = "Garut";

console.log(`Halo, nama saya ${nama}. Saya berumur ${umur} tahun dan berasal dari ${kota}.`);

// 3. Trim, ubah ke huruf besar, lalu hitung panjang
const kalimat = "  Belajar JavaScript  ";
const kalimatBersih = kalimat.trim().toUpperCase();

console.log("Kalimat bersih:", kalimatBersih);
console.log("Panjang:", kalimatBersih.length);

// 4. Prediksi dan hasil operasi
console.log('"10" + 5:', "10" + 5, "| prediksi: \"105\" (konkatenasi string)");
console.log('"10" - 5:', "10" - 5, "| prediksi: 5 (string dikonversi ke number)");
console.log('"10" * "2":', "10" * "2", "| prediksi: 20 (kedua string dikonversi ke number)");
console.log("true + 1:", true + 1, "| prediksi: 2 (true dikonversi menjadi 1)");
console.log('"abc" * 2:', "abc" * 2, "| prediksi: NaN (tidak bisa dikonversi ke number)");

// 5. Boolean dari delapan nilai berbeda
console.log("Boolean(0):", Boolean(0)); // false karena 0 adalah falsy
console.log('Boolean(""):', Boolean("")); // false karena string kosong adalah falsy
console.log('Boolean(" "):', Boolean(" ")); // true karena string berisi spasi, meskipun hanya spasi
console.log("Boolean([]):", Boolean([])); // true karena array adalah objek dan semua objek truthy
console.log("Boolean({}):", Boolean({})); // true karena object adalah objek dan semua objek truthy
console.log("Boolean(null):", Boolean(null)); // false karena null adalah falsy
console.log('Boolean("false"):', Boolean("false")); // true karena string "false" tidak kosong
console.log("Boolean(NaN):", Boolean(NaN)); // false karena NaN adalah falsy