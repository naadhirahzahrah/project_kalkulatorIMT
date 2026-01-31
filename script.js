let userData = {};
let currentDate = new Date();

function switchTab(tabName, event) {
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  document.getElementById(`${tabName}-tab`).classList.add("active");

  event.target.classList.add("active");

  if (tabName === "kalender") {
    renderCalendar();
  }
}

function hitungIMT() {
  const berat = parseFloat(document.getElementById("berat").value);
  const tinggiCm = parseFloat(document.getElementById("tinggi").value);
  const usia = parseInt(document.getElementById("usia").value);
  const jenisKelamin = document.getElementById("jenis-kelamin").value;
  const aktivitas = parseFloat(document.getElementById("aktivitas").value);

  if (isNaN(berat) || isNaN(tinggiCm) || isNaN(usia)) {
    alert("Masukkan angka yang valid untuk berat, tinggi, dan usia!");
    return;
  }

  if (berat <= 0 || tinggiCm <= 0 || usia <= 0) {
    alert("Berat, tinggi, dan usia harus lebih dari nol!");
    return;
  }

  userData = { berat, tinggiCm, usia, jenisKelamin, aktivitas };

  const tinggiMeter = tinggiCm / 100;

  const IMT = berat / (tinggiMeter * tinggiMeter);

  let kategori = "";
  let kelasKategori = "";

  if (IMT < 18.5) {
    kategori = "underweight";
    kelasKategori = "underweight";
  } else if (IMT < 25) {
    kategori = "Normal";
    kelasKategori = "normal";
  } else if (IMT < 30) {
    kategori = "overweight";
    kelasKategori = "overweight";
  } else {
    kategori = "Obesitas";
    kelasKategori = "obesitas";
  }

  let BMR;
  if (jenisKelamin === "laki") {
    BMR = 88.362 + 13.397 * berat + 4.799 * tinggiCm - 5.677 * usia;
  } else {
    BMR = 447.593 + 9.247 * berat + 3.098 * tinggiCm - 4.33 * usia;
  }

  const TDEE = BMR * aktivitas;

  document.getElementById("imtValue").textContent = IMT.toFixed(2);
  document.getElementById("kategori").textContent = kategori;
  document.getElementById("kategori").className = "kategori " + kelasKategori;

  document.getElementById("bmr-value").textContent = Math.round(BMR) + " kkal";
  document.getElementById("tdee-value").textContent =
    Math.round(TDEE) + " kkal";

  document.getElementById("hasil").style.display = "block";

  hitungKebutuhanNutrisi(TDEE, kategori);

  switchTab("nutrisi");
}

function hitungKebutuhanNutrisi(TDEE, kategori) {
  let proteinRatio, carbRatio, fatRatio;

  if (kategori === "underweight") {
    proteinRatio = 0.3;
    carbRatio = 0.45;
    fatRatio = 0.25;
  } else if (kategori === "underweight") {
    proteinRatio = 0.25;
    carbRatio = 0.5;
    fatRatio = 0.25;
  } else {
    proteinRatio = 0.35;
    carbRatio = 0.4;
    fatRatio = 0.25;
  }

  const proteinKalori = TDEE * proteinRatio;
  const carbKalori = TDEE * carbRatio;
  const fatKalori = TDEE * fatRatio;

  const proteinGram = Math.round(proteinKalori / 4);
  const carbGram = Math.round(carbKalori / 4);
  const fatGram = Math.round(fatKalori / 9);

  document.getElementById("protein-value").textContent = proteinGram + " gram";
  document.getElementById("karbohidrat-value").textContent = carbGram + " gram";
  document.getElementById("lemak-value").textContent = fatGram + " gram";

  tampilkanSaranMakanan(kategori, proteinGram, carbGram, fatGram);

  document.getElementById("detail-nutrisi").style.display = "block";
}

function tampilkanSaranMakanan(kategori, protein, carb, fat) {
  const saranMakanan = document.getElementById("saran-makanan");
  saranMakanan.innerHTML = "";

  let saran = "";

  if (kategori === "underweight") {
    saran = `
                    <p>Untuk menaikkan berat badan secara sehat:</p>
                    <ul>
                        <li><strong>Sumber Protein:</strong> Daging tanpa lemak, ikan, telur, kacang-kacangan, susu</li>
                        <li><strong>Sumber Karbohidrat:</strong> Nasi merah, oat, ubi, roti gandum</li>
                        <li><strong>Sumber Lemak Sehat:</strong> Alpukat, kacang-kacangan, minyak zaitun</li>
                        <li><strong>Tips:</strong> Makan 5-6 kali sehari dengan porsi kecil, konsumsi smoothie tinggi kalori</li>
                    </ul>
                `;
  } else if (kategori === "Normal") {
    saran = `
                    <p>Untuk mempertahankan berat badan ideal:</p>
                    <ul>
                        <li><strong>Sumber Protein:</strong> Ayam tanpa kulit, ikan, tahu, tempe, kacang-kacangan</li>
                        <li><strong>Sumber Karbohidrat:</strong> Nasi merah, quinoa, singkong, jagung</li>
                        <li><strong>Sumber Lemak Sehat:</strong> Ikan salmon, alpukat, biji chia, minyak kelapa</li>
                        <li><strong>Tips:</strong> Pertahankan pola makan seimbang, variasi makanan, dan olahraga teratur</li>
                    </ul>
                `;
  } else if (kategori === "overweight") {
    saran = `
                    <p>Untuk menurunkan berat badan secara sehat:</p>
                    <ul>
                        <li><strong>Sumber Protein:</strong> Dada ayam tanpa kulit, ikan putih, putih telur, lentil</li>
                        <li><strong>Sumber Karbohidrat:</strong> Sayuran hijau, brokoli, kembang kol, beri-berian</li>
                        <li><strong>Sumber Lemak Sehat:</strong> Kacang almond dalam porsi kecil, minyak zaitun</li>
                        <li><strong>Tips:</strong> Kurangi gula dan makanan olahan, tingkatkan asupan serat, minum air sebelum makan</li>
                    </ul>
                `;
  }  else if (kategori === "Obesitas") {
    saran = `
        <p>Untuk menurunkan berat badan secara intensif:</p>
        <ul>
            <li><strong>Sumber Protein:</strong> Dada ayam tanpa kulit, ikan putih, putih telur, kacang lentil</li>
            <li><strong>Sumber Karbohidrat:</strong> Sayuran hijau, brokoli, kembang kol, buah rendah gula</li>
            <li><strong>Sumber Lemak Sehat:</strong> Minyak zaitun, kacang almond dalam porsi kecil</li>
            <li><strong>Tips:</strong> Konsultasi dengan ahli gizi, kurangi gula dan makanan olahan, tingkatkan olahraga teratur, fokus pada pola makan tinggi serat</li>
        </ul>
    `;
}

  saranMakanan.innerHTML = saran;
}

function renderCalendar() {
  const calendarEl = document.getElementById("calendar");
  calendarEl.innerHTML = "";

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  days.forEach((day) => {
    const dayEl = document.createElement("div");
    dayEl.className = "day-header";
    dayEl.textContent = day;
    calendarEl.appendChild(dayEl);
  });

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  document.getElementById("current-month").textContent =
    `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Hitung jumlah hari dalam bulan
  const daysInMonth = lastDay.getDate();

  let firstDayIndex = firstDay.getDay();

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "calendar-day";
    calendarEl.appendChild(emptyDay);
  }

  const today = new Date();
  for (let i = 1; i <= daysInMonth; i++) {
    const dayEl = document.createElement("div");
    dayEl.className = "calendar-day";

    if (
      i === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      dayEl.classList.add("today");
    }

    const dayNumber = document.createElement("div");
    dayNumber.className = "day-header";
    dayNumber.textContent = i;
    dayEl.appendChild(dayNumber);

    const suggestion = document.createElement("div");
    suggestion.className = "suggestion";
    suggestion.textContent = getSuggestionForDay(i, month);
    dayEl.appendChild(suggestion);

    calendarEl.appendChild(dayEl);
  }

  document.getElementById("prev-month").onclick = () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
  };

  document.getElementById("next-month").onclick = () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
  };
}

function getSuggestionForDay(day, month) {
  const suggestions = [
    "Minum 8 gelas air",
    "Olahraga 30 menit",
    "Makan buah & sayur",
    "Istirahat cukup",
    "Hindari gula berlebih",
    "Jalan kaki 10.000 langkah",
    "Meditasi 10 menit",
    "Makan protein cukup",
    "Kurangi makanan olahan",
    "Tidur 7-8 jam",
    "Makan tanpa distraksi",
    "Latihan kekuatan",
    "Makan serat cukup",
    "Hindari makan larut malam",
    "Minum air sebelum makan",
    "Makan porsi kecil sering",
    "Konsumsi lemak sehat",
    "Latihan kardio",
    "Makan perlahan",
    "Kurangi garam",
    "Makan biji-bijian utuh",
    "Latihan fleksibilitas",
    "Makan ikan 2x seminggu",
    "Hindari minuman manis",
    "Makan kacang-kacangan",
    "Latihan pernapasan",
    "Makan produk susu rendah lemak",
    "Jangan lewatkan sarapan",
    "Makan beragam warna",
    "Evaluasi progress",
  ];

  const index = (day + month) % suggestions.length;
  return suggestions[index];
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("berat").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      hitungIMT();
    }
  });

  document.getElementById("tinggi").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      hitungIMT();
    }
  });

  renderCalendar();
});
