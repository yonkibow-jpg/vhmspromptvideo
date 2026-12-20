# Cinematic Prompt Engine (versi untuk Claude)

Bikin prompt video AI dari **judul/deskripsi** atau dari **video referensi**, untuk beberapa model video (Seedance, Kling, Runway, Wan, Hailuo, Luma). Ini versi yang jalan **di dalam Claude (claude.ai) sebagai Artifact**, memakai akun Claude kamu sendiri, tanpa API key.

## Cara pasang di akun Claude kamu
1. Download semua file repo ini (tombol hijau **Code → Download ZIP**, lalu ekstrak).
2. Buka claude.ai di akunmu, mulai chat baru, lampirkan semua file hasil ekstrak (`index.html`, `app.js`, `core.js`, `registry.js`, dan isi folder `vendor`).
3. Kirim pesan ini ke Claude:

> Tolong buat artifact multi-file dari file-file yang kulampirkan, persis apa adanya tanpa mengubah isi. Namanya "Cinematic Prompt Engine". Aktifkan kemampuan: analisis gambar (sample dengan images), penyimpanan data (db), user, dan unduhan (downloads).

4. Buka artifact yang dibuat. Menu: **Buat Prompt**, **Riwayat**, **Pengaturan**.

## Cara pakai singkat
- Halaman **Buat Prompt** mulai dari kotak teks: tulis judul/ide, pilih lama, dialog, gaya, rasio, model, lalu **Buat Prompt**.
- Mau dari video? Klik tombol kecil **Dari video** di atas kotak teks.
- Tab **Benerin adegan** dan **Karakter** (ganti pemeran pakai foto) ada di sisi hasil.

## Catatan jujur
- Versi ini memakai kuota akun Claude pemakainya. Claude membatasi jumlah gambar per panggilan (mis. 4), jadi video panjang dianalisis dari beberapa cuplikan saja.
- Langkah "pasang di akun Claude" di atas **belum dicoba orang lain**. Kemampuan artifact tergantung akun dan aplikasi Claude yang dipakai.
- Hasil prompt belum diuji ke generator video sungguhan. Semua tes otomatis memakai Claude tiruan.
- Mau pakai Qwen/penyedia lain di Termux atau VM? Itu versi berbeda, ada di folder `selfhost` pada riwayat repo ini sebelumnya (commit 1111bb5) dan bisa dipisah jadi repo sendiri.
