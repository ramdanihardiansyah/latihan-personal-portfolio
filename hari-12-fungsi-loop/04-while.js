// const jumlahkan = (angka) => {
//     let total = 0;
//     for (const n of angka) {
//         total += n;
//     }
//     return total;
// }

// console.log(jumlahkan([1, 2, 3, 4, 5])); // Output: 15

// const hitungGenap = (angka) => {
//     let jumlah = 0;
//     for (const n of angka) {
//         if (n % 2 === 0) {
//             jumlah++;
//         }
//     }
//     return jumlah;
// }

const cariTerbesar = (angka) => {
    if (angka.length === 0) return 0;

    let terbesar = angka[0];
    for (let i = 1; i < angka.length; i++) {
        if (angka[i] > terbesar) {
            terbesar = angka[i];
        }
    }
    return terbesar;
};

const hitungRataRata = (angka) => {
    if (angka.length === 0) return 0;

    let total = 0;
    for (const n of angka) {
        total += n;
    }
    return total / angka.length;
};

const hitungVokal = (teks) => {
    const vokal = "aiueo";
    let jumlah = 0;
    const teksKecil = teks.toLowerCase();

    for (const huruf of teksKecil) {
        if (vokal.includes(huruf)) {
            jumlah++;
        }
    }
    return jumlah;
};

const balikTeks = (teks) => {
    let hasil = "";
    for (let i = teks.length - 1; i >= 0; i--) {
        hasil += teks[i];
    }
    return hasil;
};

const apakahPalindrom = (teks) => {
    const teksBersih = teks.toLowerCase().replace(/\s/g, "");
    return teksBersih === balikTeks(teksBersih);
};

const faktorial = (n) => {
    if (n < 0) return 0;

    let hasil = 1;
    for (let i = 2; i <= n; i++) {
        hasil *= i;
    }
    return hasil;
};

const apakahPrima = (n) => {
    if (n < 2) return false;

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
};

const daftarPrima = (batas) => {
    const hasil = [];
    for (let i = 2; i <= batas; i++) {
        if (apakahPrima(i)) {
            hasil.push(i);
        }
    }
    return hasil;
};

console.log(cariTerbesar([3, 7, 2, 9, 5]));
console.log(hitungRataRata([10, 20, 30]));
console.log(hitungVokal("Belajar JavaScript"));
console.log(balikTeks("halo"));
console.log(apakahPalindrom("katak"));
console.log(apakahPalindrom("kasur rusak"));
console.log(faktorial(5));
console.log(apakahPrima(7));
console.log(daftarPrima(20));

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        cariTerbesar,
        hitungRataRata,
        hitungVokal,
        balikTeks,
        apakahPalindrom,
        faktorial,
        apakahPrima,
        daftarPrima
    };
}

