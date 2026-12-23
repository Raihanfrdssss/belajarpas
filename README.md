# BelajarPas

Kuis singkat untuk mengenali preferensi belajar berdasarkan delapan pilihan. Hasil bukan penilaian ilmiah. Semua proses berjalan di browser; nama dan email tidak disimpan atau dikirim.

## Menjalankan secara lokal

Gunakan Node.js yang kompatibel dengan versi Next.js yang terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk pemeriksaan:

```bash
npm run lint
node --test app/quiz.test.ts
npm run build
```

Tes menggunakan dukungan TypeScript bawaan Node.js versi 24. Build menghasilkan situs statis di folder `out/`.

## GitHub Pages

Untuk project site dengan nama repository `belajarpas`, tetapkan `NEXT_PUBLIC_BASE_PATH` menjadi `/belajarpas` **saat build**. Contoh PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/belajarpas'
npm run build
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

Untuk shell Unix gunakan `NEXT_PUBLIC_BASE_PATH=/belajarpas npm run build`. Sesuaikan nilainya dengan nama repository; gunakan nilai kosong untuk situs pada root domain. Nilai ini tertanam saat build, jadi perubahan memerlukan build ulang. Unggah isi `out/` sebagai artifact GitHub Pages melalui GitHub Actions dan pilih GitHub Actions sebagai sumber Pages pada pengaturan repository. Situs ini tidak memerlukan server Next.js saat dihosting. `next start` tidak digunakan untuk hasil static export.

## Catatan tugas

Implementasi menggunakan Next.js, React, TypeScript, dan Tailwind CSS yang sudah tersedia. Tidak ada analytics atau tracking aktif. Catatan proses, prompt, dan hasil pengujian dapat diisi berdasarkan pekerjaan yang benar-benar dilakukan.
