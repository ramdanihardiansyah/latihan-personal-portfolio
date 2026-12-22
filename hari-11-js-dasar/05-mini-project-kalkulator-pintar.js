const nama = "Budi";
const beratKg = 68;
const tinggiCm = 172;

function hitungBmi(berat, tinggi) {
    // Validasi berat dan tinggi harus lebih dari 0.
    if (berat <= 0 || tinggi <= 0) {
        return null;
    }

    const tinggiMeter = tinggi / 100;
    return berat / (tinggiMeter * tinggiMeter);
}

function tentukanKategori(bmi) {
    if (bmi < 18.5) return "Kurus";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Gemuk";
    return "Obesitas";
}

const bmi = hitungBmi(beratKg, tinggiCm);

if (bmi === null) {
    console.log("Data tidak valid: berat dan tinggi harus lebih dari 0.");
} else {
    const bmiBulat = bmi.toFixed(1);
    const kategori = tentukanKategori(bmi);
    console.log(`Halo ${nama}, BMI kamu ${bmiBulat} (${kategori}).`);
}