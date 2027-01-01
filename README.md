# Wuss Kart

Prototipe game balap kart 3D di browser, dibuat dengan Three.js. Tanpa proses build: seluruh game ada di `index.html`.

## Menjalankan

Buka lewat server lokal, misalnya `npx serve .`, lalu buka alamat yang muncul. Perlu internet karena Three.js dan font dimuat dari CDN.

## Kontrol

| Aksi | HP | Keyboard | Stik |
|---|---|---|---|
| Belok | Bantalan kiri | A / D | Analog kiri |
| Tembak / pakai item | Tombol Tembak | Spasi | X / RB |
| Rem, tahan untuk mundur | - (putar balik otomatis) | S | B |
| Gas (bawaan otomatis) | - | W | A |
| Drift | Otomatis saat belok panjang | Otomatis, atau tahan Shift | Otomatis, atau LB |

Angka untuk mengatur rasa main ada di objek `C` di awal skrip. Kekuatan efek turbo (FOV, blur, garis kecepatan) ada di objek `FX`.

## Kendaraan dan koin

Kendaraan ada di objek `VEH`: nama, harga, statistik `[kecepatan, akselerasi, kendali, turbo]` (skala 1-5), dan bentuk 3D-nya. Hadiah per balapan: 300, 200, 120, 60 koin untuk posisi 1-4, ditambah 5 koin per kelapa yang tersisa. Koin dan kendaraan pemain tersimpan di browser masing-masing (`localStorage`).

## Arena

Arena ada di objek `AREN`. Tiap arena punya titik trek (`pts`), tampilan dan rintangan (`build()`), pengali koin (`mul`), dan nada musik (`key`, `bpm`, `lead`).

| Arena | Tantangan | Koin |
|---|---|---|
| Kebun Kelapa | Jalur antigravitasi | x1 |
| Pantai Ombak | Ombak pasang, kepiting | x1,2 |
| Dalam Rumah | Cakar kucing, tumpahan susu | x1,3 |
| Luar Angkasa | Gravitasi rendah, meteor, tepi tanpa pagar | x1,5 |

## Statistik pemain

Pemain unik dihitung per perangkat (nomor acak di `localStorage`) lewat Edge Function Supabase `wuss`. Buka `/statistik.html` dengan kode rahasia `STAT_KODE` yang disimpan di Supabase. `api/ping.js` dipanggil harian supaya database gratis tidak dijeda.

## Tingkat kesulitan dan papan peringkat

Tingkat kesulitan ada di objek `DIF`. Papan peringkat menyimpan waktu terbaik per perangkat per arena di tabel `skor`; nama panggilan disaring di Edge Function dan bisa dihapus dari `/statistik.html`.

## Grafis

Ada dua mutu: tinggi dan rendah (tombol Grafis di menu dan Jeda). Mutu tinggi memakai pantulan lingkungan, normal map, dedaunan kartu, rumput, dan color grading. Arena Kebun Kelapa punya versi lengkapnya di `AREN.kebun.hq()`.
