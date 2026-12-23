// function sapa(nama) {
//     return `Halo, ${nama}`;
// }

// const hasil = sapa("Budi");
// console.log(hasil);
// console.log(sapa("siti"));


const kuadrat = (n) => {
    return n * n;
};

const luasPersegiPanjang = (panjang, lebar) => {
    return panjang * lebar;
};

const apakahGenap = (n) => {
    if (n % 2 === 0) {
        return true;
    }
    return false;
};

const formatRupiah = (angka) => {
    return `Rp. ${angka.toLocaleString("id-ID")}`;
};

const gradeNilai = (nilai) => {
    if (nilai < 0 || nilai > 100) {
        return "tidak valid";
    }

    if (nilai >= 90) return "A";
    if (nilai >= 75) return "B";
    if (nilai >= 60) return "C";
    if (nilai >= 40) return "D";
    return "E";
};

const sapa = (nama, sapaan = "Halo") => {
    return `${sapaan}, ${nama}`;
};

console.log(sapa("Budi"));
console.log(gradeNilai(90));
console.log(formatRupiah(1000000));