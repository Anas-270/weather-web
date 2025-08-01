const apiKey = "3cc96ae43a2548dc127b69cfe75231b4"; // Ganti jika perlu

// 1. Ambil elemen form dan div untuk hasil
const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const resultDiv = document.getElementById("weatherResult");

// 2. Tambahkan event listener ke form ketika disubmit
form.addEventListener("submit", function (e) {
  e.preventDefault(); // mencegah reload halaman

  const city = cityInput.value.trim(); // ambil nama kota

  if (city === "") {
    resultDiv.textContent = "Silakan masukkan nama kota.";
    return;
  }

  // 3. Buat URL API
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

  // 4. Ambil data dari API
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("Kota tidak ditemukan.");
      }
      return response.json(); // ubah ke format JSON
    })
    .then(data => {
      // 5. Ambil info cuaca dari data
      const suhu = data.main.temp;
      const cuaca = data.weather[0].description;
      const kota = data.name;

      // 6. Tampilkan ke layar
      resultDiv.innerHTML = `
        <h2>${kota}</h2>
        <p>${cuaca}</p>
        <p><strong>${suhu}°C</strong></p>
      `;
    })
    .catch(error => {
      resultDiv.textContent = error.message;
    });
});
