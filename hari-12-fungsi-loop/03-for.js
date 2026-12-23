// for (let i = 0; i < 5; i++) {
//     console.log(`Perulangan ke-${i}`);
// }

// for (let i = 0; i <= 30; i++) {
//     if (i % 3 ===0 && i % 5 === 0) {
//         console.log(`${i} - FizzBuzz`);
//     } else if (i % 3 === 0) {
//         console.log(`${i} - Fizz`);
//     } else if (i % 5 === 0) {
//         console.log(`${i} - Buzz`);
//     } console.log(i);
// }

// const buah = ["apel", "jeruk", "mangga"];
// for (const item of buah) {
//   console.log(item);
// }

// 1. Cetak angka 1 sampai 20
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// 1. Cetak hanya angka genap dari 1 sampai 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 1. Hitung mundur 10 sampai 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 2. Tabel perkalian 7
for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

// 3. Jumlahkan angka 1 sampai 100
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

// 5. Pola segitiga bintang
for (let i = 1; i <= 5; i++) {
    let pola = "";
    for (let j = 1; j <= i; j++) {
        pola += "*";
    }
    console.log(pola);
}

// 6. Cetak array beserta nomor urut
const nama = ["Budi", "Siti", "Andi"];
for (let i = 0; i < nama.length; i++) {
    console.log(`${i + 1}. ${nama[i]}`);
}

// 7. Lewati kelipatan 3 dan berhenti pada kelipatan 25
for (let i = 1; i <= 30; i++) {
    if (i % 25 === 0) {
        break;
    }
    if (i % 3 === 0) {
        continue;
    }
    console.log(i);
}

// 8. Tracing for (let i = 2; i < 12; i += 3)
// Sebelum dijalankan:
// i | Kondisi i < 12 | Aksi
// 2 | true           | i menjadi 5
// 5 | true           | i menjadi 8
// 8 | true           | i menjadi 11
// 11| true           | i menjadi 14
// 14| false          | loop berhenti

// 4. Berapa kali angka 1000 dapat dibagi 2 sampai hasilnya di bawah 1?
// let angka = 1000;
// let jumlahPembagian = 0;

// while (angka >= 1) {
//     angka /= 2;
//     jumlahPembagian++;
// }

// console.log(jumlahPembagian);

let angka = 2000;
let jumlahPembagian = 0;

while (angka >= 1) {
    angka /= 2;
    jumlahPembagian += 2;
}
console.log(jumlahPembagian);