// const hari = "lainnya";

// switch (hari) {
//   case "senin":
//     console.log("Awal pekan");
//     break;
//   case "sabtu":
//   case "minggu":
//     console.log("Akhir pekan");
//     break;
//   default:
//     console.log("Hari biasa");
// }

// const bulan = 'gehel';

// switch (bulan) {
//     case 'januari':
//     case 'februari':
//     case 'maret':
//         console.log('Quartal 1');
//         break;
//     case 'april':
//     case 'mei':
//     case 'juni':
//         console.log('Quartal 2');
//         break;
//     case 'juli':
//     case 'agustus':
//     case 'september':
//         console.log('Quartal 3');
//         break;
//     case 'oktober':
//     case 'november':
//     case 'desember':
//         console.log('Quartal 4');
//         break;
//     default:
//         console.log('Bulan tidak valid');
// }

// 1. Konverter nilai
function konversiNilai(nilai) {
  if (nilai < 0 || nilai > 100) {
    return "tidak valid";
  }

  if (nilai >= 90) return "A";
  if (nilai >= 75) return "B";
  if (nilai >= 60) return "C";
  if (nilai >= 40) return "D";
  return "E";
}

const angkaNilai = [90, 75, 0, 100, -1, 101, 60];
for (const nilai of angkaNilai) {
  console.log(`Nilai ${nilai}: ${konversiNilai(nilai)}`);
}

// 2. Tahun kabisat
function cekTahunKabisat(tahun) {
  const kabisat =
    tahun % 4 === 0 && (tahun % 100 !== 0 || tahun % 400 === 0);

  return kabisat ? "tahun kabisat" : "bukan tahun kabisat";
}

dataTahun = [1900, 2000, 2024, 2025];
for (const tahun of dataTahun) {
  console.log(`${tahun}: ${cekTahunKabisat(tahun)}`);
}

// 3. Konversi angka 1-7 menjadi nama hari
function namaHari(angka) {
  switch (angka) {
    case 1:
      return "Senin";
    case 2:
      return "Selasa";
    case 3:
      return "Rabu";
    case 4:
      return "Kamis";
    case 5:
      return "Jumat";
    case 6:
      return "Sabtu";
    case 7:
      return "Minggu";
    default:
      return "angka tidak valid";
  }
}

console.log(`Hari 1: ${namaHari(1)}`);
console.log(`Hari 7: ${namaHari(7)}`);
console.log(`Hari 8: ${namaHari(8)}`);

// 4. Harga tiket bioskop berdasarkan umur
function hargaTiket(umur) {
  if (umur < 5) return 0;
  if (umur <= 12) return 25000;
  if (umur <= 59) return 50000;
  return 30000;
}

for (const umur of [4, 5, 12, 13, 59, 60]) {
  const harga = hargaTiket(umur);
  console.log(`Umur ${umur} tahun: harga tiket Rp${harga.toLocaleString("id-ID")}`);
}

