const keranjang = [
    {nama: "Buku", harga: 45000, jumlah: 2},
    {nama: "Pensil", harga: 3000, jumlah: 10},
    {nama: "Penghapus", harga: 5000, jumlah: 3},
];

const hitungSubtotal = (item) => {
    return item.harga * item.jumlah;
};

const hitungTotal = (keranjang) => {
    let total = 0;
    for (const item of keranjang) {
        total += hitungSubtotal(item);
    }
    return total;
};

const hitungDiskon = (total) => {
    if (total > 100000) {
        return total * 0.1; // Diskon 10%
    }
    return 0;
};

const formatRupiah = (angka) => {
    return `Rp ${angka.toLocaleString("id-ID")}`;
};

const cetakStruk = (keranjang) => {
    console.log("===== STRUK =====");

    for (const item of keranjang) {
        const subtotal = hitungSubtotal(item);
        console.log(
            `${item.nama.padEnd(10)}${item.jumlah} x ${formatRupiah(item.harga).padStart(8)} = ${formatRupiah(subtotal)}`
        );
    }

    const total = hitungTotal(keranjang);
    const diskon = hitungDiskon(total);
    const bayar = total - diskon;

    console.log(`Total    : ${formatRupiah(total)}`);
    console.log(`Diskon   : ${formatRupiah(diskon)}`);
    console.log(`Bayar    : ${formatRupiah(bayar)}`);
};

cetakStruk(keranjang);