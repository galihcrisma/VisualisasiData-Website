# Produksi Listrik Asia Tenggara

Galih Crismaningtyas · 2311102085

Dashboard ini membantu pembaca membandingkan produksi listrik di lima negara Asia Tenggara, mengikuti trennya, dan melihat komposisi sumber pembangkit. Dibuat dengan HTML, CSS, JavaScript, dan Chart.js lokal.

## Link pengumpulan

- [Repository GitHub](https://github.com/galihcrisma/VisualisasiData-Website)
- [Dashboard produksi di Vercel](https://visualisasidata-website.vercel.app/)
- [Screenshot desktop](screenshots/dashboard-desktop.png) dan [screenshot emulasi smartphone](screenshots/dashboard-mobile.png).

## Sumber dataset

[Our World in Data — Energy Dataset](https://github.com/owid/energy-data), dengan data bauran pembangkitan yang dikompilasi dari [Ember](https://ember-energy.org/data/yearly-electricity-data/) dan sumber yang dirinci di [codebook OWID](https://github.com/owid/energy-data/blob/master/owid-energy-codebook.csv). Snapshot diambil pada 19 Desember 2026.

Dataset lokal mencakup 120 catatan tahunan (5 negara × 24 tahun, 2000–2023) untuk Indonesia, Malaysia, Thailand, Vietnam, dan Filipina. Kolom sumber yang dipakai adalah iso_code, country, year, fossil_electricity, renewables_electricity, dan nuclear_electricity. Seluruh nilai produksi dalam terawatt-jam (TWh). Nama Filipina diterjemahkan untuk tampilan. Data disertakan dalam [CSV](data/electricity.csv) dan JSON.

Total di dashboard adalah jumlah produksi fosil, terbarukan, dan nuklir. Nilai nuklir tercatat nol untuk semua observasi yang dipilih. Lima negara ini merupakan cakupan analisis.

| Grafik | Cara membaca |
| --- | --- |
| Line Chart | Produksi listrik fosil dan terbarukan di negara fokus, sepanjang 2000–2023. Tahun pilihan ditandai dengan titik. |
| Bar Chart | Total produksi masing-masing negara pada tahun pilihan, diurutkan dari tertinggi. Batang hijau menandai negara fokus. |
| Pie Chart | Porsi fosil dan terbarukan terhadap total produksi negara dan tahun pilihan. Legenda menampilkan persentase. |

Filter negara dan tahun tersimpan dalam URL. Tabel menyediakan angka untuk perbandingan lima negara dan riwayat negara fokus.

## Menjalankan secara lokal

Dari direktori proyek, jalankan:

    python -m http.server 8000

Buka http://localhost:8000. Dataset dan Chart.js disertakan secara lokal. Lisensi Chart.js ada di folder vendor.

## Publikasi GitHub dan Vercel

1. Buat repository publik di akun pengumpulan Galih. Unggah isi folder proyek agar index.html berada di root repository. Jika memakai repository induk, sertakan folder lengkap proyek.
2. Impor repository tersebut sebagai proyek baru di Vercel. Pilih preset **Other**. Gunakan Root Directory . untuk repository tersendiri, atau Joki/GalihCrismaningtyas_2311102085 jika memakai repository induk. File vercel.json sudah mengatur situs statis tanpa proses build atau install.
3. Setelah status **Ready**, buka domain produksi melalui jendela privat dan smartphone. Periksa grafik, filter, tabel, dan unduhan CSV.
4. Isi link GitHub dan Vercel di bagian pengumpulan. Gunakan screenshot dari URL produksi jika diminta sebagai bukti deployment.

[Panduan konfigurasi build Vercel](https://vercel.com/docs/builds/configure-a-build).
