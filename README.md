# WeatherApp (React Native + Expo + Open-Meteo)

Aplikasi ramalan cuaca untuk mengecek kondisi cuaca terkini dan perkiraan 7 hari ke depan berdasarkan nama kota. Dibuat dengan React Native Expo dan TypeScript, serta bisa dijalankan di HP maupun browser.

1. `npm install`
2. Tidak perlu konfigurasi atau API key (data dari Open-Meteo).
3. `npx expo start`, lalu scan QR dengan Expo Go atau jalankan di emulator.

## Tampilan di Web Laptop
<img width="932" height="343" alt="image" src="https://github.com/user-attachments/assets/2837a399-4f0c-430c-aae1-73ccda9ed73d" />

<img width="937" height="254" alt="image" src="https://github.com/user-attachments/assets/2079eb75-36a1-4548-be14-2dc874d74026" />

## Tampilan di HP
<p align="center">
  <img src="https://github.com/user-attachments/assets/9932667f-d6b8-4b01-be92-5c907fd67073" width="300" alt="Tampilan di HP" />
</p>

## Features
- Search weather by city name
- Current temperature, condition, and wind speed
- Feels-like temperature and humidity
- 7-day forecast with min/max temperature and rain probability
- Weather icons, including a moon icon at night
- Lilac and pink gradient background

## Cara Menggunakan
1. Saat dibuka, aplikasi menampilkan cuaca kota Bandung.
2. Ketik nama kota lain di kolom pencarian.
3. Tekan tombol cari atau Enter.
4. Gulir ke bawah untuk melihat ramalan 7 hari.

## Kondisi Cuaca

| Kode WMO | Kondisi |
|---|---|
| 0 | Cerah |
| 1–3 | Berawan |
| 45–48 | Berkabut |
| 51–67 | Hujan |
| 71–77 | Salju |
| 80–82 | Hujan Deras |
| 85–86 | Hujan Salju |
| 95–99 | Hujan Badai |

## Technologies
- React Native
- Expo SDK 58
- Expo Router
- TypeScript
- Open-Meteo API

## Installation

```bash
npm install
npx expo start
```

## Project Structure

```
weather-app/
├── src/
│   ├── app/
│   │   ├── _layout.tsx      # Pengaturan navigasi dan status bar
│   │   └── index.tsx        # Halaman utama
│   └── services/
│       └── weatherApi.ts    # Pengambilan data cuaca
├── app.json                 # Konfigurasi Expo
└── package.json             # Daftar dependency
```

## Cara Kerja
1. Nama kota dikirim ke Geocoding API untuk mendapatkan latitude dan longitude.
2. Koordinat tersebut dikirim ke Forecast API.
3. Hasilnya ditampilkan di kartu cuaca dan daftar ramalan.
4. Jika kota tidak ditemukan atau koneksi gagal, muncul pesan error.

## API Setup
No account or API key needed. The API requests are in `src/services/weatherApi.ts`:

1. Open-Meteo Geocoding API, to find the city coordinates.
2. Open-Meteo Forecast API, to get the weather data.

## Troubleshooting
- **Expo Go tidak kompatibel:** perbarui aplikasi Expo Go di HP.
- **QR code tidak bisa dibuka:** pastikan HP dan laptop memakai Wi-Fi yang sama, atau jalankan `npx expo start --tunnel`.
- **Tampilan belum berubah:** jalankan `npx expo start --clear`.

## Author
Yuanitha Nasya Arthanti
