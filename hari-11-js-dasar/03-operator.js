// 1. Luas dan keliling lingkaran
const jariJari = 7;
const luas = Math.PI * jariJari * jariJari;
const keliling = 2 * Math.PI * jariJari;

console.log("Luas lingkaran:", luas.toFixed(2));
console.log("Keliling lingkaran:", keliling.toFixed(2));

// 2. Cek genap atau ganjil
const x = 13;
const statusAngka = x % 2 === 0 ? "Genap" : "Ganjil";

console.log(`${x} adalah angka ${statusAngka}`);

// 3. Konversi 3725 detik
const totalDetik = 3725;
const jam = Math.floor(totalDetik / 3600);
const sisaSetelahJam = totalDetik % 3600;
const menit = Math.floor(sisaSetelahJam / 60);
const detik = sisaSetelahJam % 60;

console.log(`${totalDetik} detik = ${jam} jam, ${menit} menit, ${detik} detik`);

// 4. Lima perbandingan == dan === yang hasilnya berbeda
// == membandingkan setelah konversi tipe, sedangkan === wajib sama tipe dan nilai.
console.log("5 == \"5\":", 5 == "5", "| 5 === \"5\":", 5 === "5");
console.log("0 == false:", 0 == false, "| 0 === false:", 0 === false);
console.log("'' == 0:", "" == 0, "| '' === 0:", "" === 0);
console.log("null == undefined:", null == undefined, "| null === undefined:", null === undefined);
console.log("true == 1:", true == 1, "| true === 1:", true === 1);

// 5. Kombinasi operator logika
const sudahLogin = true;
const adalahAdmin = false;

console.log("sudahLogin && adalahAdmin:", sudahLogin && adalahAdmin);
console.log("sudahLogin || adalahAdmin:", sudahLogin || adalahAdmin);
console.log("!sudahLogin:", !sudahLogin);
console.log("!adalahAdmin:", !adalahAdmin);