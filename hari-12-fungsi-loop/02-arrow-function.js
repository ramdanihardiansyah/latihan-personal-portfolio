// Empat fungsi dari Latihan 1 diubah menjadi arrow function.
const kuadrat = (n) => n * n;
const luasPersegiPanjang = (panjang, lebar) => panjang * lebar;
const apakahGenap = (n) => n % 2 === 0;
const formatRupiah = (angka) => `Rp. ${angka.toLocaleString("id-ID")}`;

const jalankanDuaKali = (fungsi) => {
    fungsi();
    fungsi();
};

console.log(kuadrat(5));
console.log(luasPersegiPanjang(4, 3));
console.log(apakahGenap(10));
console.log(formatRupiah(1000000));

jalankanDuaKali(() => console.log("Dipanggil dua kali"));

const global = "Terlihat di mana-mana";

const tesScope = () => {
    const lokalFungsi = "Hanya ada di dalam fungsi";

    if (true) {
        const lokalBlok = "Hanya ada di dalam blok if";
        console.log(lokalBlok);
    }

    console.log(global);
    console.log(lokalFungsi);

    // Variable lokalFungsi tidak bisa diakses di luar tesScope.
    // Variable lokalBlok tidak bisa diakses di luar blok if.
};

tesScope();
console.log(global);

try {
    console.log(lokalFungsi);
} catch (error) {
    console.log(error.message);
    // Pesan error: ReferenceError: lokalFungsi is not defined
    // Penjelasan: const memiliki function scope pada tesScope,
    // sehingga variabel tersebut tidak dapat diakses dari luar fungsi.
}

try {
    console.log(lokalBlok);
} catch (error) {
    console.log(error.message);
    // Pesan error: ReferenceError: lokalBlok is not defined
    // Penjelasan: const memiliki block scope pada blok if,
    // sehingga variabel tersebut tidak dapat diakses dari luar blok.
}

const hitungPajak = (harga, persen) => {
    return harga * persen / 100;
};

const hargaAkhir = (harga) => {
    const pajak = hitungPajak(harga, 11);
    return harga + pajak;
};

console.log(hitungPajak(100000, 11));
console.log(hargaAkhir(100000));

