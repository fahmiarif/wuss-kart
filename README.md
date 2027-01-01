# Wuss Kart

Prototipe game balap kart 3D di browser, dibuat dengan Three.js. Tanpa proses build: seluruh game ada di `index.html`.

## Menjalankan

Buka lewat server lokal, misalnya `npx serve .`, lalu buka alamat yang muncul. Perlu internet karena Three.js dan font dimuat dari CDN.

## Kontrol

| Aksi | HP | Keyboard | Stik |
|---|---|---|---|
| Belok | Bantalan kiri | A / D | Analog kiri |
| Drift | Tahan Drift | Spasi | LB / RB |
| Item | Tombol item | E | X |
| Rem, tahan untuk mundur | Rem | S | B |
| Gas (bawaan otomatis) | - | W | A |

Angka untuk mengatur rasa main ada di objek `C` di awal skrip. Kekuatan efek turbo (FOV, blur, garis kecepatan) ada di objek `FX`.

## Kendaraan dan koin

Kendaraan ada di objek `VEH`: nama, harga, statistik `[kecepatan, akselerasi, kendali, turbo]` (skala 1-5), dan bentuk 3D-nya. Hadiah per balapan: 300, 200, 120, 60 koin untuk posisi 1-4, ditambah 5 koin per kelapa yang tersisa. Koin dan kendaraan pemain tersimpan di browser masing-masing (`localStorage`).
